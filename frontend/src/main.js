// src/main.js
// Lógica del listado principal: fetch, renderizado, paginación, búsqueda, edición, eliminación

const API = '/api/distritos';

let state = { page: 1, limit: 10, q: '' };

const tableBody     = document.getElementById('tableBody');
const pagination    = document.getElementById('pagination');
const searchInput   = document.getElementById('searchInput');
const btnSearch     = document.getElementById('btnSearch');
const btnClear      = document.getElementById('btnClear');
const modalBackdrop = document.getElementById('modalBackdrop');
const editId        = document.getElementById('editId');
const editNom       = document.getElementById('editNom');
const editCod       = document.getElementById('editCod');
const editPob       = document.getElementById('editPob');
const btnCancel     = document.getElementById('btnCancel');
const btnSave       = document.getElementById('btnSave');
const toast         = document.getElementById('toast');

async function apiFetch(url, options = {}) {
  const res  = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error en la solicitud');
  return data;
}

function showToast(msg, ms = 2500) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), ms);
}

function renderTable(rows) {
  if (!rows.length) {
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--color-muted)">Sin resultados.</td></tr>`;
    return;
  }
  tableBody.innerHTML = rows.map(d => `
    <tr>
      <td>${d.id_dis}</td>
      <td>${escHtml(d.nom_dis)}</td>
      <td>${escHtml(d.cod_postal)}</td>
      <td class="num">${Number(d.poblacion).toLocaleString('es-PE')}</td>
      <td>
        <button class="btn-edit"
          data-id="${d.id_dis}"
          data-nom="${escAttr(d.nom_dis)}"
          data-cod="${escAttr(d.cod_postal)}"
          data-pob="${d.poblacion}">Editar</button>
        <button class="btn-del" data-id="${d.id_dis}">Eliminar</button>
      </td>
    </tr>
  `).join('');

  tableBody.querySelectorAll('.btn-edit').forEach(b => b.addEventListener('click', openEditModal));
  tableBody.querySelectorAll('.btn-del').forEach(b  => b.addEventListener('click', deleteDistrito));
}

function renderPagination(meta) {
  const { page, totalPages, total, limit } = meta;
  if (totalPages <= 1) { pagination.innerHTML = ''; return; }
  const from = (page - 1) * limit + 1;
  const to   = Math.min(page * limit, total);
  let html = `<span class="info">Mostrando ${from}–${to} de ${total}</span>`;
  html += `<button id="btnPrev" ${page === 1 ? 'disabled' : ''}>‹ Anterior</button>`;

  const delta = 2;
  const pages = new Set([1, totalPages]);
  for (let i = Math.max(2, page - delta); i <= Math.min(totalPages - 1, page + delta); i++) pages.add(i);
  [...pages].sort((a, b) => a - b).forEach((p, idx, arr) => {
    if (idx > 0 && p - arr[idx - 1] > 1) html += `<span>…</span>`;
    html += `<button class="${p === page ? 'active' : ''}" data-page="${p}">${p}</button>`;
  });

  html += `<button id="btnNext" ${page === totalPages ? 'disabled' : ''}>Siguiente ›</button>`;
  pagination.innerHTML = html;
  document.getElementById('btnPrev')?.addEventListener('click', () => loadData(page - 1));
  document.getElementById('btnNext')?.addEventListener('click', () => loadData(page + 1));
  pagination.querySelectorAll('button[data-page]').forEach(b => {
    b.addEventListener('click', () => loadData(Number(b.dataset.page)));
  });
}

async function loadData(page = state.page) {
  state.page = page;
  const params = new URLSearchParams({ page: state.page, limit: state.limit, q: state.q });
  try {
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--color-muted)">Cargando…</td></tr>`;
    const { data, meta } = await apiFetch(`${API}?${params}`);
    renderTable(data);
    renderPagination(meta);
  } catch (err) {
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#dc2626;padding:1.5rem">${err.message}</td></tr>`;
  }
}

btnSearch.addEventListener('click', () => { state.q = searchInput.value.trim(); loadData(1); });
searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') btnSearch.click(); });
btnClear.addEventListener('click', () => { searchInput.value = ''; state.q = ''; loadData(1); });

function openEditModal(e) {
  const btn = e.currentTarget;
  editId.value  = btn.dataset.id;
  editNom.value = btn.dataset.nom;
  editCod.value = btn.dataset.cod;
  editPob.value = btn.dataset.pob;
  modalBackdrop.classList.remove('hidden');
  editNom.focus();
}
function closeModal() { modalBackdrop.classList.add('hidden'); }
btnCancel.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e => { if (e.target === modalBackdrop) closeModal(); });

btnSave.addEventListener('click', async () => {
  const nom = editNom.value.trim();
  const cod = editCod.value.trim();
  const pob = parseInt(editPob.value) || 0;
  if (!nom || !cod) { showToast('⚠️ Nombre y código postal son obligatorios'); return; }

  btnSave.disabled = true;
  try {
    await apiFetch(`${API}/${editId.value}`, {
      method: 'PUT',
      body: JSON.stringify({ nom_dis: nom, cod_postal: cod, poblacion: pob }),
    });
    closeModal();
    showToast('✅ Distrito actualizado');
    loadData();
  } catch (err) {
    showToast(`❌ ${err.message}`);
  } finally {
    btnSave.disabled = false;
  }
});

async function deleteDistrito(e) {
  const id = e.currentTarget.dataset.id;
  if (!confirm(`¿Eliminar el distrito #${id}?`)) return;
  try {
    await apiFetch(`${API}/${id}`, { method: 'DELETE' });
    showToast('🗑️ Distrito eliminado');
    loadData();
  } catch (err) {
    showToast(`❌ ${err.message}`);
  }
}

function escHtml(str) { return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function escAttr(str) { return String(str).replace(/"/g,'&quot;'); }

loadData(1);