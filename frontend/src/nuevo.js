// src/nuevo.js
// Lógica del formulario de alta de distrito

const API = '/api/distritos';

const nomInput   = document.getElementById('nom_dis');
const codInput   = document.getElementById('cod_postal');
const pobInput   = document.getElementById('poblacion');
const errNom     = document.getElementById('err_nom');
const errCod     = document.getElementById('err_cod');
const btnGuardar = document.getElementById('btnGuardar');

function validar() {
  let ok = true;
  errNom.style.display = !nomInput.value.trim() ? 'block' : 'none';
  errCod.style.display = !codInput.value.trim() ? 'block' : 'none';
  if (!nomInput.value.trim() || !codInput.value.trim()) ok = false;
  return ok;
}

nomInput.addEventListener('input', () => { if (nomInput.value.trim()) errNom.style.display = 'none'; });
codInput.addEventListener('input', () => { if (codInput.value.trim()) errCod.style.display = 'none'; });

btnGuardar.addEventListener('click', async () => {
  if (!validar()) return;
  btnGuardar.disabled    = true;
  btnGuardar.textContent = 'Guardando…';
  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nom_dis:    nomInput.value.trim(),
        cod_postal: codInput.value.trim(),
        poblacion:  parseInt(pobInput.value) || 0,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error al guardar');
    window.location.href = '/';
  } catch (err) {
    alert(`❌ ${err.message}`);
    btnGuardar.disabled    = false;
    btnGuardar.textContent = 'Guardar';
  }
});

[nomInput, codInput, pobInput].forEach(el => {
  el.addEventListener('keydown', e => { if (e.key === 'Enter') btnGuardar.click(); });
});