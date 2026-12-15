# Conectar SYSTEM XP V6.2 con Google Sheets (5 minutos)

Archivos: `SYSTEM_XP_DATABASE_V6_2.xlsx` (la base de datos) y `apps-script/Code.gs` (el puente). Los dos están hechos para funcionar juntos.

1. **Subir el Excel:** Google Drive → subir `SYSTEM_XP_DATABASE_V6_2.xlsx` → clic derecho → *Abrir con → Hojas de cálculo de Google* → **Archivo → Guardar como hoja de cálculo de Google**. (Trabaja siempre con la copia nativa de Google, no con el .xlsx.)
2. **Zona horaria:** *Archivo → Configuración → Zona horaria* = `America/La_Paz`.
3. **Apps Script:** *Extensiones → Apps Script* → borra todo → pega `apps-script/Code.gs` → guardar.
4. **Token:** ya es `solo_jhordi33` en `Code.gs` y en `js/app.js`. Si lo cambias, cámbialo en los dos.
5. **Publicar:** *Implementar → Nueva implementación → Aplicación web* → Ejecutar como: **Yo** → Quién tiene acceso: **Cualquier usuario** → Implementar → autoriza permisos → copia la URL que termina en `/exec`.
6. **Pegar la URL** en `js/app.js`, constante `API_URL` (línea 2).
7. **Probar:** abre en el navegador `TU_URL/exec?action=bootstrap&token=solo_jhordi33`. Debe responder `"ok":true` y `"version":6`.
8. Sube la carpeta `EXP_yo` completa a tu hosting (o Live Server) y recarga con **Ctrl + F5**. En MÁS → estado debe decir `NUBE + LOCAL`.

## Qué escribe y qué no
El script solo escribe en REGISTRO, CONFIG, MISIONES, LOGROS, BOSS, ESPECIALES, METAS, PREMIOS, ATRIBUTOS (columna A) y PLAYER (B4 nombre, B8 racha). Todo lo demás son fórmulas y nunca se toca. Capacidad: 20.000 registros.

## Si cambias el código del script
Cada vez que modifiques `Code.gs`: *Implementar → Administrar implementaciones → editar (lápiz) → Versión: Nueva versión*. La URL no cambia.

## Problemas típicos
- **Estado `LOCAL`:** URL, token o versión de implementación incorrectos (repite el paso 7).
- **"No existe la pestaña X":** no renombres las pestañas del Excel.
- **XP no baja al deshacer:** borra la fila equivocada solo desde la app; el script se encarga de la hoja.
