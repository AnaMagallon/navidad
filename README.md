# Árbol de navidad

Aplicación desarrollada con React que representa un árbol de navidad. Incluye un botón que permite encender y apagar las luces del árbol.

## Herramientas empleadas

- React: creación y organización de los componentes  
- JavaScript: programación de la lógica y la interacción de los componentes
- CSS: diseño visual de los componentes  
- Visual Studio Code: entorno de desarrollo empleado para escribir el código  
- Navegador web: visualización del funcionamiento de la aplicación

## Componentes creados

- Copa: representa la copa del árbol de navidad. Recibe la propiedad encendido, con el valor por defecto false, para simular las luces.  
- Tronco: representa el tronco del árbol.
- Maceta: representa la maceta.
- Boton: recibe la función encender para cambiar el estado de las luces.

## Funcionamiento

El componente principal App emplea useState para controlar el estado de las luces. Al pulsar el botón, cambia el estado y las luces se encienden o se apagan.

## Estilos

Cada componente tiene su propio archivo CSS.

## Instalación y ejecución

Para clonar y ejecutar este proyecto en tu equipo local, sigue estos pasos:

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/AnaMagallon/navidad
   ```
2. **Accede a la carpeta del proyecto:**
   ```bash
   cd navidad
   ```
3. **Instala las dependencias:**
   ```bash
   npm install
   ```
4. **Arranca el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
