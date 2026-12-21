/**
 * RIXO · Receptor de formularios del sitio web
 * --------------------------------------------
 * Guarda cotizaciones, postulaciones y propuestas de proveedores en una hoja de
 * Google Sheets PRIVADA, y los archivos adjuntos (CV, catálogos) en una carpeta
 * PRIVADA de Google Drive. Solo las personas con quienes se compartan la hoja y
 * la carpeta (p. ej. responsables de contratación y compras) podrán verlos.
 *
 * Instalación:
 * 1. Crea una hoja de cálculo privada "RIXO · Solicitudes web".
 * 2. Extensiones > Apps Script, pega este archivo y completa FOLDER_ID.
 * 3. Implementar > Nueva implementación > Aplicación web
 *      Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario
 * 4. Copia la URL /exec en NEXT_PUBLIC_FORMS_ENDPOINT y vuelve a publicar el sitio.
 *
 * La URL solo permite ESCRIBIR filas nuevas; no expone los datos guardados.
 */
const FOLDER_ID = "PEGAR_ID_DE_CARPETA_PRIVADA_DE_DRIVE";
const SHEETS = { mayoreo: "Cotizaciones", vacante: "Postulaciones", proveedor: "Proveedores" };
const MAX_PER_HOUR = 30; // límite básico anti‑spam

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const name = SHEETS[body.type];
    if (!name) return json({ ok: false, error: "tipo inválido" });

    const cache = CacheService.getScriptCache();
    const count = Number(cache.get("count") || 0);
    if (count > MAX_PER_HOUR) return json({ ok: false, error: "límite" });
    cache.put("count", String(count + 1), 3600);

    const data = body.data || {};
    if (data.archivo && data.archivo.base64) {
      const blob = Utilities.newBlob(Utilities.base64Decode(data.archivo.base64), data.archivo.type, data.archivo.name);
      const file = DriveApp.getFolderById(FOLDER_ID).createFile(blob);
      data.archivo = file.getUrl();
    } else {
      data.archivo = "";
    }
    delete data.privacidad;

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
    const keys = Object.keys(data);
    if (sheet.getLastRow() === 0) sheet.appendRow(["fecha", ...keys, "estatus"]);
    const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const row = header.map((h) => (h === "fecha" ? new Date() : h === "estatus" ? "Nuevo" : clean(data[h])));
    sheet.appendRow(row);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Evita inyección de fórmulas en Sheets
function clean(v) {
  const s = v == null ? "" : String(v).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
