/**
 * SYSTEM XP V6.2 — Google Sheets API (para SYSTEM_XP_DATABASE_V6_2)
 * Reglas de oro:
 *  - Escribe SOLO en: REGISTRO, CONFIG, MISIONES, LOGROS, BOSS, ESPECIALES, METAS, PREMIOS,
 *    ATRIBUTOS (columna A) y PLAYER (B4 nombre, B8 racha).
 *  - NUNCA toca celdas con fórmulas (PLAYER, ATRIBUTOS B:F, ESTADISTICAS, RANGOS).
 */
const TOKEN = 'solo_jhordi33'; // Debe coincidir con API_TOKEN en js/app.js
const FIRST_DATA_ROW = 4;
const MAX_RECORDS = 19990;   // las fórmulas de la hoja llegan a la fila 20000
const ATTR_SLOTS = 40;       // ATRIBUTOS!A4:A43
const NON_MISSION = ['Logro', 'Especial', 'Boss', 'Bonus'];
const SHEETS = { PLAYER:'PLAYER', REGISTRO:'REGISTRO', MISIONES:'MISIONES', LOGROS:'LOGROS', BOSS:'BOSS',
  ATRIBUTOS:'ATRIBUTOS', ESPECIALES:'ESPECIALES', METAS:'METAS', PREMIOS:'PREMIOS', CONFIG:'CONFIG' };

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function authorized_(t) { return String(t || '') === TOKEN && TOKEN !== 'CAMBIA_ESTE_TOKEN'; }

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!authorized_(p.token)) return json_({ ok: false, error: 'Token inválido o sin configurar.' });
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (p.action === 'bootstrap') return json_(readBootstrap_(ss));
    return json_(readPlayer_(ss));
  } catch (err) { return json_({ ok: false, error: String(err && err.message || err) }); }
}

function doPost(e) {
  let lock;
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!authorized_(payload.token)) return json_({ ok: false, error: 'Token inválido o sin configurar.' });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    lock = LockService.getScriptLock(); lock.waitLock(20000);
    if (payload.action !== 'sync') { legacySave_(ss, payload); return json_({ ok: true, mensaje: 'Datos V5 guardados.' }); }
    const result = applySync_(ss, payload.state || {});
    return json_({ ok: true, mensaje: 'SYSTEM XP V6.2 sincronizado.', updatedAt: new Date().toISOString(), result: result });
  } catch (err) { return json_({ ok: false, error: String(err && err.message || err) }); }
  finally { if (lock) { try { lock.releaseLock(); } catch (_) {} } }
}

/* ---------- utilidades ---------- */
function sheet_(ss, name) { const sh = ss.getSheetByName(name); if (!sh) throw new Error('No existe la pestaña ' + name); return sh; }
function tz_() { try { return SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone() || Session.getScriptTimeZone(); } catch (_) { return Session.getScriptTimeZone(); } }
function num_(v, d) { const n = Number(v); return isFinite(n) ? n : (d || 0); }
function yes_(v) { const s = String(v == null ? '' : v).trim().toLowerCase(); return v === true || ['sí','si','yes','true','1','activa','activo','completada','completado'].indexOf(s) >= 0; }
function iso_(v) {
  if (v instanceof Date && !isNaN(v.getTime())) return Utilities.formatDate(v, tz_(), 'yyyy-MM-dd');
  if (typeof v === 'number' && isFinite(v) && v > 20000) return Utilities.formatDate(new Date(Date.UTC(1899, 11, 30) + v * 86400000), 'UTC', 'yyyy-MM-dd');
  const s = String(v == null ? '' : v).trim();
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : '';
}
function time_(v) {
  if (v instanceof Date && !isNaN(v.getTime())) return Utilities.formatDate(v, tz_(), 'HH:mm');
  if (typeof v === 'number' && v >= 0 && v < 1) { const m = Math.round(v * 1440); return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  return String(v == null ? '' : v).trim();
}
function dateCell_(s) { return s ? Utilities.parseDate(s, tz_(), 'yyyy-MM-dd') : ''; }
function body_(ss, name, width) {
  const sh = sheet_(ss, name), last = sh.getLastRow();
  if (last < FIRST_DATA_ROW) return [];
  return sh.getRange(FIRST_DATA_ROW, 1, last - FIRST_DATA_ROW + 1, width).getValues().filter(r => r.some(v => v !== '' && v !== null));
}
function replace_(ss, name, rows, width, formats) {
  const sh = sheet_(ss, name), last = sh.getLastRow();
  if (last >= FIRST_DATA_ROW) sh.getRange(FIRST_DATA_ROW, 1, last - FIRST_DATA_ROW + 1, width).clearContent();
  if (!rows.length) return;
  const end = FIRST_DATA_ROW + rows.length - 1;
  if (end > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), end - sh.getMaxRows());
  Object.keys(formats || {}).forEach(col => sh.getRange(FIRST_DATA_ROW, Number(col), rows.length, 1).setNumberFormat(formats[col]));
  sh.getRange(FIRST_DATA_ROW, 1, rows.length, width).setValues(rows);
}
function setIfNoFormula_(sh, cell, value) { const r = sh.getRange(cell); if (!r.getFormula()) r.setValue(value); }
function levelInfo_(xp) { return { level: Math.max(1, Math.floor((1 + Math.sqrt(1 + 8 * Math.max(0, xp) / 100)) / 2)) }; }

/* ---------- lectura ---------- */
function readPlayer_(ss) {
  const v = sheet_(ss, SHEETS.PLAYER).getRange('B4:B8').getValues().map(r => r[0]);
  return { nombre: String(v[0] || 'Jugador'), xp: num_(v[1]), nivel: num_(v[2], 1), rango: String(v[3] || 'E'), racha: num_(v[4]) };
}
function readConfig_(ss) {
  const out = {}, meta = {};
  body_(ss, SHEETS.CONFIG, 5).forEach(r => {
    const k = String(r[0] || '').trim(); if (!k) return;
    let v = r[2];
    if (typeof v === 'string') { try { v = JSON.parse(v); } catch (_) {} }
    out[k] = v; meta[k] = num_(r[1]);
  });
  return { values: out, updated: meta };
}
function readBootstrap_(ss) {
  const cfg = readConfig_(ss), bossMeta = cfg.values.bossMeta || {};
  const records = body_(ss, SHEETS.REGISTRO, 9).map(r => ({
    id: String(r[0] || ''), date: iso_(r[1]), time: time_(r[2]), missionId: String(r[3] || ''), mission: String(r[4] || ''),
    attr: String(r[5] || 'General'), xp: num_(r[6]), type: String(r[7] || 'Misión'), note: String(r[8] || '')
  })).filter(r => r.id);
  const missions = body_(ss, SHEETS.MISIONES, 9).map(r => ({
    id: String(r[0] || ''), day: String(r[1] || '').toUpperCase(), time: time_(r[2]), name: String(r[3] || ''),
    attr: String(r[4] || 'General'), xp: num_(r[5]), description: String(r[6] || ''), active: r[7] === '' ? true : yes_(r[7])
  })).filter(x => x.id && x.day && x.name);
  const bosses = body_(ss, SHEETS.BOSS, 6).map(r => {
    const id = String(r[0] || ''), m = bossMeta[id] || {};
    return { id: id, name: String(r[1] || ''), objective: String(r[2] || ''), xp: num_(r[3]), status: String(r[5] || 'PENDIENTE'),
      completedAt: iso_(m.completedAt), notes: String(m.notes || '') };
  }).filter(x => x.id && x.name);
  const specials = body_(ss, SHEETS.ESPECIALES, 7).map(r => ({
    id: String(r[0] || ''), name: String(r[1] || ''), rarity: String(r[2] || 'RARA'), xp: num_(r[3]),
    attr: String(r[4] || 'General'), status: String(r[6] || 'PENDIENTE')
  })).filter(x => x.id && x.name);
  const goals = body_(ss, SHEETS.METAS, 9).map(r => ({
    id: String(r[0] || ''), name: String(r[1] || ''), attr: String(r[2] || 'General'), target: num_(r[3]),
    keys: String(r[4] || ''), start: iso_(r[5]), progress: num_(r[6]), status: String(r[8] || ''), notes: ''
  })).filter(x => x.id && x.name);
  const attributes = sheet_(ss, SHEETS.ATRIBUTOS).getRange(FIRST_DATA_ROW, 1, ATTR_SLOTS, 1).getValues()
    .map(r => String(r[0] || '').trim()).filter(Boolean);
  // achievements: [] a propósito. Los logros viven en el código de la app; la hoja solo los refleja.
  return { ok: true, version: 6, player: readPlayer_(ss), records: records, missions: missions, achievements: [],
    bosses: bosses, attributes: attributes, specials: specials, goals: goals, config: cfg.values };
}

/* ---------- escritura ---------- */
function mergeRecords_(ss, incoming, deletedIds) {
  const deleted = new Set((deletedIds || []).map(String)), map = new Map();
  body_(ss, SHEETS.REGISTRO, 9).forEach(r => {
    const id = String(r[0] || ''); if (!id || deleted.has(id)) return;
    map.set(id, { id: id, date: iso_(r[1]), time: time_(r[2]), missionId: String(r[3] || ''), mission: String(r[4] || ''),
      attr: String(r[5] || 'General'), xp: num_(r[6]), type: String(r[7] || 'Misión'), note: String(r[8] || '') });
  });
  (incoming || []).forEach(r => {
    if (!r || !r.id || deleted.has(String(r.id))) return;
    map.set(String(r.id), { id: String(r.id), date: iso_(r.date), time: time_(r.time), missionId: String(r.missionId || ''),
      mission: String(r.mission || ''), attr: String(r.attr || 'General'), xp: num_(r.xp), type: String(r.type || 'Misión'), note: String(r.note || '') });
  });
  const merged = Array.from(map.values()).sort((a, b) => (a.date + ' ' + a.time).localeCompare(b.date + ' ' + b.time));
  if (merged.length > MAX_RECORDS) throw new Error('REGISTRO supera ' + MAX_RECORDS + ' filas: amplía las fórmulas de la hoja.');
  replace_(ss, SHEETS.REGISTRO, merged.map(r => [r.id, dateCell_(r.date), r.time, r.missionId, r.mission, r.attr, r.xp, r.type, r.note]), 9, { 2: 'yyyy-mm-dd', 3: '@' });
  return merged;
}
function writeConfig_(ss, config) {
  const sh = sheet_(ss, SHEETS.CONFIG), rows = body_(ss, SHEETS.CONFIG, 5), idx = {};
  rows.forEach((r, i) => { const k = String(r[0] || '').trim(); if (k) idx[k] = i; });
  const now = Date.now(), today = Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd');
  Object.keys(config || {}).forEach(k => {
    const json = JSON.stringify(config[k] === undefined ? null : config[k]);
    if (idx[k] === undefined) { rows.push([k, now, json, '', today]); idx[k] = rows.length - 1; return; }
    const row = rows[idx[k]];
    if (String(row[2]) !== json) { row[3] = row[2]; row[1] = now; row[2] = json; row[4] = today; }
  });
  replace_(ss, SHEETS.CONFIG, rows, 5, { 3: '@' });
}
function achProgress_(a, records, level, xpTotal) {
  const k = String(a.indicator || '').toLowerCase();
  const missions = records.filter(r => NON_MISSION.indexOf(r.type) < 0);
  if (k.indexOf('misiones completadas') >= 0) return missions.length;
  if (k.indexOf('racha máxima') >= 0) {
    const days = Array.from(new Set(missions.map(r => r.date).filter(Boolean))).sort(); let best = 0, run = 0, prev = null;
    days.forEach(d => { const t = Date.parse(d + 'T00:00:00Z'); run = prev !== null && t - prev === 86400000 ? run + 1 : 1; prev = t; best = Math.max(best, run); });
    return best;
  }
  if (k.indexOf('xp en tecnología') >= 0) return records.filter(r => r.attr === 'Tecnología').reduce((s, r) => s + r.xp, 0);
  if (k.indexOf('registros en físico') >= 0) return records.filter(r => r.attr === 'Físico').length;
  if (k === 'nivel' || k.indexOf('nivel actual') >= 0) return level;
  if (k.indexOf('días perfectos') >= 0) return records.filter(r => String(r.id).indexOf('BD_') === 0).length;
  if (k.indexOf('xp total') >= 0) return xpTotal;
  return 0;
}
function goalProgress_(g, records) {
  const keys = String(g.keys || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean), start = iso_(g.start);
  return records.filter(r => r.date >= start && r.attr === g.attr && (!keys.length || keys.some(k => String(r.mission || '').toLowerCase().indexOf(k) >= 0)))
    .reduce((s, r) => s + Math.max(0, r.xp), 0);
}
function applySync_(ss, st) {
  const records = mergeRecords_(ss, st.records, st.deletedRecords);
  const xpTotal = records.reduce((s, r) => s + r.xp, 0), level = levelInfo_(xpTotal).level;
  const player = st.player || {}, claims = new Set((st.claims || []).map(String));
  const p = sheet_(ss, SHEETS.PLAYER);
  setIfNoFormula_(p, 'B4', String(player.name || player.nombre || 'Jugador'));
  setIfNoFormula_(p, 'B8', num_(player.streak));

  const missions = (st.missions || []).filter(x => x && x.id).map(x => [String(x.id), String(x.day || ''), String(x.time || ''), String(x.name || ''),
    String(x.attr || 'General'), num_(x.xp), String(x.description || ''), x.active === false ? 'NO' : 'SÍ', /^U/.test(String(x.id)) ? 'Personalizada' : 'Base']);
  if (missions.length) replace_(ss, SHEETS.MISIONES, missions, 9, { 3: '@' });

  const ach = (st.achievements || []).map(a => {
    const prog = achProgress_(a, records, level, xpTotal), target = num_(a.target), done = claims.has(String(a.id));
    return [String(a.id), String(a.name), String(a.condition || ''), prog, target, num_(a.xp), done ? 'COMPLETADO' : (target > 0 && prog >= target ? 'LISTO' : 'EN PROGRESO')];
  });
  if (ach.length) replace_(ss, SHEETS.LOGROS, ach, 7);

  const sp = (st.specials || []).map(x => [String(x.id), String(x.name), String(x.rarity || 'RARA'), num_(x.xp), String(x.attr || 'General'),
    /^X/.test(String(x.id)) ? 'Personalizada' : 'Base', claims.has(String(x.id)) ? 'COMPLETADA' : 'PENDIENTE']);
  if (sp.length) replace_(ss, SHEETS.ESPECIALES, sp, 7);

  const bossMeta = {};
  const bs = (st.bosses || []).map(x => {
    const id = String(x.id), done = claims.has(id);
    if (done) bossMeta[id] = { completedAt: iso_(x.completedAt) || Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd'), notes: String(x.notes || '') };
    else if (x.notes) bossMeta[id] = { completedAt: '', notes: String(x.notes) };
    return [id, String(x.name), String(x.objective || ''), num_(x.xp), /^Y/.test(id) ? 'Personalizado' : 'Base', done ? 'COMPLETADO' : 'PENDIENTE'];
  });
  if (bs.length) replace_(ss, SHEETS.BOSS, bs, 6);

  const attrs = (st.attrs || []).map(String).filter(Boolean).slice(0, ATTR_SLOTS);
  if (attrs.length) {
    const sa = sheet_(ss, SHEETS.ATRIBUTOS);
    sa.getRange(FIRST_DATA_ROW, 1, ATTR_SLOTS, 1).clearContent();           // solo columna A; B:F son fórmulas
    sa.getRange(FIRST_DATA_ROW, 1, attrs.length, 1).setValues(attrs.map(a => [a]));
  }
  const goals = (st.goals || []).map(g => {
    const pr = goalProgress_(g, records), t = num_(g.target);
    return [String(g.id), String(g.name), String(g.attr || 'General'), t, String(g.keys || ''), dateCell_(iso_(g.start)), pr, t > 0 ? Math.min(1, pr / t) : 0, pr >= t && t > 0 ? 'COMPLETADA' : 'EN PROGRESO'];
  });
  replace_(ss, SHEETS.METAS, goals, 9, { 6: 'yyyy-mm-dd', 8: '0%' });

  const cfg = Object.assign({}, st.config || {}); cfg.attrs = attrs; cfg.claims = Array.from(claims);
  const prevMeta = readConfig_(ss).values.bossMeta || {};
  cfg.bossMeta = Object.assign({}, prevMeta, bossMeta);
  Object.keys(cfg.bossMeta).forEach(id => { if (!bs.some(b => b[0] === id)) delete cfg.bossMeta[id]; });
  writeConfig_(ss, cfg);
  const rw = Array.isArray(cfg.rewards) ? cfg.rewards : [];
  replace_(ss, SHEETS.PREMIOS, rw.map(r => { const l = num_(String(r[0]).replace(/\D/g, '')); return [l, String(r[1] || ''), level >= l ? 'SÍ' : 'NO']; }), 3);
  return { records: records.length, missions: missions.length, goals: goals.length, xp: xpTotal, level: level };
}
function legacySave_(ss, payload) {
  const p = sheet_(ss, SHEETS.PLAYER);
  if (payload.nombre && String(payload.nombre).trim()) setIfNoFormula_(p, 'B4', String(payload.nombre));
  if (payload.racha !== undefined && isFinite(Number(payload.racha))) setIfNoFormula_(p, 'B8', Number(payload.racha));
  const r = payload.record;
  if (r && r.id && !body_(ss, SHEETS.REGISTRO, 1).some(x => String(x[0]) === String(r.id)))
    mergeRecords_(ss, [r], []);
}
