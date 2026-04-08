// =============================================
//  CADASTRO SOCIAL — script.js
// =============================================

const STEPS = ['beneficiario', 'conjuge', 'endereco', 'imovel', 'condicoes', 'complementares'];
const STEP_LABELS = ['Beneficiário', 'Cônjuge', 'Endereço', 'Imóvel', 'Condições', 'Complementares'];

let currentStep = 0;

// ---------- INICIALIZAÇÃO ----------
document.addEventListener('DOMContentLoaded', () => {
  renderProgress();
  renderTabs();
  showStep(0);
  setupMasks();
});

// ---------- PROGRESSO ----------
function renderProgress() {
  const bar = document.getElementById('progress-bar');
  bar.innerHTML = STEPS.map((s, i) => `
    <div class="step ${i === 0 ? 'active' : ''}" id="step-${i}">
      <div class="step-circle">${i + 1}</div>
      <span class="step-label">${STEP_LABELS[i]}</span>
    </div>
  `).join('');
}

function updateProgress(index) {
  STEPS.forEach((_, i) => {
    const el = document.getElementById(`step-${i}`);
    el.classList.remove('active', 'done');
    if (i < index) el.classList.add('done');
    if (i === index) el.classList.add('active');
  });
}

// ---------- ABAS (tabs) ----------
function renderTabs() {
  const nav = document.getElementById('tab-nav');
  nav.innerHTML = STEPS.map((s, i) => `
    <button class="tab-btn ${i === 0 ? 'active' : ''}" onclick="goToStep(${i})">${STEP_LABELS[i]}</button>
  `).join('');
}

function updateTabs(index) {
  document.querySelectorAll('.tab-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
}

// ---------- NAVEGAÇÃO ----------
function showStep(index) {
  currentStep = index;
  document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`section-${STEPS[index]}`);
  if (target) target.classList.add('active');

  updateProgress(index);
  updateTabs(index);

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');

  btnPrev.style.visibility = index === 0 ? 'hidden' : 'visible';
  btnNext.style.display = index === STEPS.length - 1 ? 'none' : 'inline-flex';
  btnSubmit.style.display = index === STEPS.length - 1 ? 'inline-flex' : 'none';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToStep(index) {
  showStep(index);
}

function nextStep() {
  if (currentStep < STEPS.length - 1) showStep(currentStep + 1);
}

function prevStep() {
  if (currentStep > 0) showStep(currentStep - 1);
}

// ---------- ENVIO ----------
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('main-form');
  const required = form.querySelectorAll('[required]');
  let valid = true;

  required.forEach(field => {
    const parent = field.closest('.field');
    if (!field.value.trim()) {
      field.classList.add('error');
      if (parent) parent.classList.add('has-error');
      valid = false;
    } else {
      field.classList.remove('error');
      if (parent) parent.classList.remove('has-error');
    }
  });

  if (!valid) {
    alert('Por favor, preencha todos os campos obrigatórios antes de enviar.');
    return;
  }

  document.getElementById('form-wrapper').style.display = 'none';
  document.getElementById('success-screen').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- MÁSCARAS ----------
function setupMasks() {
  document.querySelectorAll('[data-mask]').forEach(input => {
    const mask = input.dataset.mask;
    input.addEventListener('input', () => applyMask(input, mask));
  });
}

function applyMask(input, mask) {
  let val = input.value.replace(/\D/g, '');
  let result = '';
  let vi = 0;

  for (let i = 0; i < mask.length && vi < val.length; i++) {
    if (mask[i] === '9') {
      result += val[vi++];
    } else {
      result += mask[i];
      if (mask[i] === val[vi]) vi++;
    }
  }
  input.value = result;
}

// ---------- PRINT / EXPORTAR ----------
function printForm() {
  window.print();
}
