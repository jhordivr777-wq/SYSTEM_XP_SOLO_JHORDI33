# SYSTEM XP V6 — Google Sheets Sync

Esta versión conecta la aplicación web con el libro `SYSTEM_XP_DATABASE_V6_SYNC.xlsx` mediante Google Apps Script. La interfaz sigue funcionando con almacenamiento local cuando no hay conexión; al recuperar internet, sincroniza el estado pendiente.

## Qué se sincroniza

| Pestaña | Integración |
|---|---|
| `PLAYER` | Lee y actualiza nombre, XP, nivel, rango, racha y métricas derivadas. Respeta las fórmulas de las celdas individuales que ya tengan fórmula. |
| `REGISTRO` | Historial completo con ID único, fecha, hora, misión, atributo, XP, tipo y nota. Los IDs evitan duplicados; los deshacer se replican en la hoja. |
| `MISIONES` | Rutinas de lunes a domingo, horario, nombre, atributo, XP, descripción y estado activa. Las altas, ediciones y bajas de la aplicación se sincronizan. |
| `LOGROS` | Lee condiciones, indicadores, objetivos y recompensas; guarda si cada logro fue reclamado. |
| `BOSS` | Lee bosses y objetivos; sincroniza altas personalizadas y estado completado. |
| `ESPECIALES` | Lee misiones especiales; sincroniza altas personalizadas, atributo, rareza, XP y estado. |
| `ATRIBUTOS` | Lee nombres y actualiza XP, nivel, progreso y cantidad de registros. |
| `METAS` | Sincroniza altas, ediciones y bajas; calcula XP actual y estado usando `REGISTRO`. |
| `CONFIG` | Sincroniza día de prueba, sonido, música, tema, duración de temporada, avisos, bonus de racha, recompensas, atributos, fechas de gracia y metadatos internos. |
| `ESTADISTICAS` | Actualiza métricas de atributos y KPIs a partir de `REGISTRO`. |
| `RANGOS` | Hoja de referencia; no necesita escritura desde la app. |
| `GUIA_V6` | Guía del libro; no necesita escritura desde la app. |

## Preparar la base de datos

1. Sube `SYSTEM_XP_DATABASE_V6_SYNC.xlsx` a Google Drive.
2. Ábrelo con Google Sheets y conviértelo a formato de Hojas de cálculo de Google. Comprueba que se mantienen las pestañas y que los encabezados de las tablas continúan en la fila 3.
3. En la hoja convertida, abre **Extensiones → Apps Script**.
4. Sustituye el contenido de `Code.gs` por el archivo `apps-script/Code.gs` de este proyecto.
5. Cambia `TOKEN` en `Code.gs` por una frase propia y larga.

## Publicar la API

1. En Apps Script, pulsa **Implementar → Nueva implementación**.
2. Selecciona **Aplicación web**.
3. Ejecutar como: **Yo**.
4. Acceso: configura el acceso necesario para que tu aplicación web pueda llamar al endpoint. Para una aplicación personal, el acceso público permite la conexión desde el navegador, pero significa que el endpoint puede ser invocado por terceros que conozcan la URL.
5. Implementa y copia la URL que termina en `/exec`.
6. En `js/app.js`, actualiza `API_URL` con esa URL y coloca exactamente el mismo valor de token en `API_TOKEN`.
7. Guarda y publica una **nueva versión** cada vez que cambies `Code.gs`.

> **Seguridad:** el navegador debe enviar el token, por eso `API_TOKEN` queda visible para quien inspeccione el JavaScript publicado. Este token es una barrera básica, no autenticación fuerte. No guardes información sensible en esta hoja ni publiques el endpoint en un repositorio abierto. Para cuentas multiusuario o datos privados, conviene añadir autenticación real.

## Arrancar la aplicación

Abre la carpeta `EXP_yo` con VS Code Live Server o despliega sus archivos en un hosting estático HTTPS. No abras `index.html` mediante `file://`, porque los navegadores restringen las peticiones a Google Apps Script en ese modo.

Al iniciar, la aplicación solicita `action=bootstrap` y carga las pestañas operativas. Los cambios se guardan primero en `localStorage` y luego se envían a Google Sheets. Si no hay internet, conserva el trabajo local y vuelve a intentar al recuperar conexión.

## Prueba recomendada

1. Abre la app y revisa **ESTADO DEL SISTEMA**: debe mostrar `NUBE + LOCAL` y `SINCRONIZADO`.
2. Completa una misión y comprueba que aparezca una sola fila nueva en `REGISTRO`.
3. Crea una misión personalizada y revisa `MISIONES`.
4. Crea una meta y revisa `METAS`.
5. Cambia un ajuste (por ejemplo, tema musical) y revisa `CONFIG`.
6. Abre la app en otra ventana/dispositivo usando la misma URL y comprueba que descarga el mismo historial y catálogos.

## Compatibilidad y fuente de datos

La app conserva una copia local para trabajar sin conexión. Al sincronizar, `REGISTRO` es la fuente de verdad del historial y del XP acumulado. Las definiciones de misiones, logros, bosses, especiales, metas y atributos se cargan desde sus pestañas correspondientes. Evita editar a la vez el mismo catálogo desde dos dispositivos sin actualizar la app entre cambios.
