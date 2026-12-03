# JuanchisLab · Design System global

## Recursos
- `global.css`: tokens visuales, superficies, densidad, contraste, movimiento y estilos compartidos.
- `global.js`: selector global de apariencia, temas, vista previa, importación/exportación y persistencia local.

## Integración
Las aplicaciones publicadas dentro de una carpeta de primer nivel deben incluir:
```html
<link rel="stylesheet" href="../design-system/global.css">
<script src="../design-system/global.js" defer></script>
```
El workflow `.github/workflows/sync-apps.yml` inyecta ambos recursos después de copiar las aplicaciones originales, por lo que la integración no se pierde al sincronizar.

## Tokens
Las variables `--jl-*` son la fuente central. Para compatibilidad gradual con módulos existentes, el runtime también publica aliases como `--bg`, `--card`, `--panel`, `--ink`, `--mut`, `--line`, `--focus` y `--acc`.

## Preferencias
Se guardan en `localStorage` bajo `juanchislab:appearance:v1` y se comparten entre aplicaciones servidas desde el mismo origen/navegador. No se sincronizan todavía entre dispositivos ni perfiles autenticados; para eso se debe conectar un documento de preferencias por UID en Firebase y mantener el almacenamiento local como caché.

## Regla para nuevas aplicaciones
Toda nueva aplicación publicada en el portal debe cargar estos dos recursos y consumir los tokens globales. Si se agrega una carpeta nueva al portal, actualizar la lista `apps` del workflow para que reciba la inyección automática.
