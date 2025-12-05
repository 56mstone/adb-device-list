# 📦 Instalación de la extensión localmente (.vsix)
installar directo => cursor --install-extension adb-device-list-0.0.1.vsix
Guía para generar e instalar tu extensión de VS Code o Cursor sin publicarla en el Marketplace.

------------------------------------------------------------

## 1️⃣ Generar el archivo .vsix

Dentro del directorio de tu extensión, ejecutar:

vsce package

Esto generará un archivo similar a:

adb-device-list-0.0.1.vsix

------------------------------------------------------------

## 2️⃣ Instalar la extensión en Visual Studio Code

Ejecutar:

code --install-extension adb-device-list-0.0.1.vsix

También puedes instalarla desde la interfaz gráfica:

- Abrir Extensions
- Clic en ⋯ (arriba a la derecha)
- Seleccionar Install from VSIX…
- Elegir el archivo .vsix

------------------------------------------------------------

## 3️⃣ Instalar la extensión en Cursor

Opción A: Desde terminal

cursor --install-extension adb-device-list-0.0.1.vsix

Opción B: Arrastrar el archivo

Arrastra el archivo .vsix dentro de Cursor.
Cursor mostrará un popup para confirmar la instalación.

------------------------------------------------------------

## 4️⃣ Verificar instalación

En VS Code o Cursor:

- Abrir Extensions
- Buscar: ADB Device List
- Debe aparecer instalada correctamente con tu publisher configurado.
