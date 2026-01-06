# Frost Ecuador

Aplicación móvil para el monitoreo y alertas de heladas en las zonas altas del Ecuador. Permite a los agricultores registrar sus cultivos, recibir alertas en tiempo real sobre condiciones climáticas adversas y acceder a información relevante para proteger sus cosechas.

## 🚀 Tecnologías

- **React Native** (0.81.5) con **Expo** (54.0.0)
- **TypeScript** (5.9.2)
- **React Navigation** (7.x) - Navegación entre pantallas
- **NativeWind** - Estilos con Tailwind CSS
- **React Native Maps** - Visualización de mapas y ubicación de cultivos
- **Yarn** - Gestor de paquetes

## 📱 Funcionalidades

- Registro y gestión de cultivos con ubicación geográfica
- Alertas en tiempo real sobre riesgo de heladas
- Visualización de cultivos en mapa interactivo
- Notificaciones push personalizadas
- Noticias y artículos relacionados con agricultura
- Perfil de usuario y configuración de permisos

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
yarn start          # Iniciar servidor de desarrollo
yarn android        # Ejecutar en Android
yarn ios            # Ejecutar en iOS
yarn web             # Ejecutar en web

# Calidad de código
yarn lint           # Verificar código con ESLint y Prettier
yarn format         # Formatear código automáticamente
```

## 📋 Requisitos

- Node.js
- Yarn
- Expo CLI (opcional, se instala con las dependencias)

## 🔧 Configuración

1. Instalar dependencias:
```bash
yarn install
```

2. Configurar variables de entorno:
   - Crear archivo `.env` basado en `.env.example`
   - Agregar `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` con tu API key de Google Maps

3. Iniciar la aplicación:
```bash
yarn start
```

## 📁 Estructura del Proyecto

```
src/
├── app/              # Layouts principales
├── components/       # Componentes reutilizables
├── constants/        # Constantes y datos mock
├── features/         # Módulos por funcionalidad
│   ├── auth/        # Autenticación
│   ├── crop/        # Gestión de cultivos
│   ├── frost/       # Alertas de heladas
│   ├── home/        # Pantalla principal
│   ├── news/        # Noticias
│   └── ...
├── navigation/       # Configuración de navegación
├── types/            # Tipos TypeScript compartidos
├── utils/            # Utilidades y helpers
└── config/           # Configuración de la app
```

## 📝 Notas

- La aplicación está en desarrollo activo
- Actualmente utiliza datos mock para demostración
- Requiere configuración de Google Maps API para funcionalidad completa de mapas

