'use strict';

// ============================================================
// DEMO DATA
// ============================================================

const DEPARTMENTS = [
  { id: 'general',   name: 'General Consultation', icon: '🩺', desc: 'Primary healthcare, routine check-ups, and general medical concerns.' },
  { id: 'pediatrics',name: 'Pediatrics',            icon: '👶', desc: 'Specialized medical care for infants, children, and adolescents.' },
  { id: 'obgyn',     name: 'OB-Gynecology',         icon: '🤰', desc: "Women's reproductive health, prenatal care, and gynecological services." },
  { id: 'internal',  name: 'Internal Medicine',     icon: '🫁', desc: 'Diagnosis and treatment of complex internal diseases in adults.' },
  { id: 'cardiology',name: 'Cardiology',             icon: '❤️', desc: 'Heart and cardiovascular system diagnosis, treatment, and care.' },
  { id: 'laboratory',name: 'Laboratory',             icon: '🧪', desc: 'Complete laboratory testing including blood work and urinalysis.' },
  { id: 'radiology', name: 'Radiology',              icon: '📡', desc: 'Medical imaging: X-ray, ultrasound, CT scan, and more.' },
  { id: 'dental',    name: 'Dental',                 icon: '🦷', desc: 'Comprehensive dental care including cleaning, fillings, and extractions.' },
];

const DOCTORS = [
  { id: 'd01', name: 'Dr. Maria Santos',   dept: 'general',   specialty: 'General Medicine',  avatar: '👩‍⚕️', bio: 'Board-certified GP with 15 years of experience in primary care.' },
  { id: 'd02', name: 'Dr. Jose Reyes',     dept: 'cardiology',specialty: 'Cardiologist',       avatar: '👨‍⚕️', bio: 'Specialist in heart disease, ECG interpretation, and cardiac surgery.' },
  { id: 'd03', name: 'Dr. Ana Lim',        dept: 'pediatrics', specialty: 'Pediatrician',      avatar: '👩‍⚕️', bio: 'Dedicated to the health of children from birth through adolescence.' },
  { id: 'd04', name: 'Dr. Roberto Cruz',   dept: 'internal',  specialty: 'Internal Medicine',  avatar: '👨‍⚕️', bio: 'Expert in diagnosing and managing complex systemic diseases.' },
  { id: 'd05', name: 'Dr. Patricia Gomez', dept: 'obgyn',     specialty: 'OB-Gynecologist',    avatar: '👩‍⚕️', bio: "Specialist in women's health, prenatal care, and reproductive medicine." },
  { id: 'd06', name: 'Dr. Michael Torres', dept: 'dental',    specialty: 'Dentist',             avatar: '👨‍⚕️', bio: 'Providing comprehensive dental care with a gentle, patient-friendly touch.' },
  { id: 'd07', name: 'Dr. Elena Ramos',    dept: 'radiology', specialty: 'Radiologist',         avatar: '👩‍⚕️', bio: 'Expert in medical imaging interpretation and diagnostic procedures.' },
  { id: 'd08', name: 'Dr. Benjamin Tan',   dept: 'laboratory',specialty: 'Pathologist',         avatar: '👨‍⚕️', bio: 'Specialist in clinical laboratory diagnostics and pathology.' },
];

const SAMPLE_APPOINTMENTS = [
  {
    referenceNumber: 'TMC-20240501-0001', patientName: 'Juan dela Cruz', age: '35', sex: 'Male',
    contactNumber: '09171234567', emailAddress: 'juan@example.com', address: 'Purok Maharlika, Tagum City, Davao del Norte',
    department: 'Cardiology', preferredDoctor: 'Dr. Jose Reyes', appointmentDate: '2024-05-15',
    appointmentTime: '09:00 AM', visitReason: 'Routine cardiac check-up', status: 'Confirmed',
    createdAt: '2024-05-01T08:00:00.000Z',
  },
  {
    referenceNumber: 'TMC-20240502-0002', patientName: 'Maria Garcia', age: '28', sex: 'Female',
    contactNumber: '09182345678', emailAddress: 'maria@example.com', address: 'Apokon, Tagum City, Davao del Norte',
    department: 'OB-Gynecology', preferredDoctor: 'Dr. Patricia Gomez', appointmentDate: '2024-05-20',
    appointmentTime: '10:00 AM', visitReason: 'Prenatal check-up, 2nd trimester', status: 'Pending',
    createdAt: '2024-05-02T09:00:00.000Z',
  },
  {
    referenceNumber: 'TMC-20240503-0003', patientName: 'Pedro Santos', age: '7', sex: 'Male',
    contactNumber: '09193456789', emailAddress: 'pedro@example.com', address: 'Visayan Village, Tagum City, Davao del Norte',
    department: 'Pediatrics', preferredDoctor: 'Dr. Ana Lim', appointmentDate: '2024-05-18',
    appointmentTime: '08:00 AM', visitReason: 'Annual wellness check and vaccinations', status: 'Cancelled',
    createdAt: '2024-05-03T10:00:00.000Z',
  },
];

// ============================================================
// LOCALSTORAGE HELPERS
// NOTE: This is temporary demo storage — browser only.
// No data is sent to any server. Clearing browser data removes all appointments.
// ============================================================

const STORAGE_KEY = 'tmc_appointments';

function getAppointments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAppointments(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function addAppointment(appt) {
  const list = getAppointments();
  list.unshift(appt); // newest first
  saveAppointments(list);
}

function updateStatus(refNum, newStatus) {
  const list = getAppointments();
  const idx  = list.findIndex(a => a.referenceNumber === refNum);
  if (idx === -1) return false;
  list[idx].status = newStatus;
  saveAppointments(list);
  return true;
}

function removeAppointment(refNum) {
  saveAppointments(getAppointments().filter(a => a.referenceNumber !== refNum));
}

function generateRefNumber() {
  const today  = new Date();
  const ymd    = today.toISOString().slice(0, 10).replace(/-/g, '');
  const todayCount = getAppointments().filter(a => a.referenceNumber.includes(ymd)).length;
  const seq    = String(todayCount + 1).padStart(4, '0');
  return `TMC-${ymd}-${seq}`;
}

// ============================================================
// RENDER: SERVICES
// ============================================================

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  grid.innerHTML = DEPARTMENTS.map(d => `
    <div class="service-card">
      <div class="service-icon">${d.icon}</div>
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
    </div>
  `).join('');
}

// ============================================================
// RENDER: DOCTORS
// ============================================================

function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;
  grid.innerHTML = DOCTORS.map(doc => {
    const dept = DEPARTMENTS.find(d => d.id === doc.dept);
    return `
      <div class="doctor-card">
        <div class="doctor-avatar">${doc.avatar}</div>
        <div class="doctor-info">
          <h3>${doc.name}</h3>
          <p class="doctor-specialty">${doc.specialty}</p>
          <p>${doc.bio}</p>
          ${dept ? `<span class="doctor-tag">${dept.icon} ${dept.name}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// FORM: POPULATE SELECTS
// ============================================================

function populateDeptSelect() {
  const sel = document.getElementById('department');
  if (!sel) return;
  DEPARTMENTS.forEach(d => {
    const opt = document.createElement('option');
    opt.value       = d.name;
    opt.textContent = `${d.icon}  ${d.name}`;
    sel.appendChild(opt);
  });
}

function updateDoctorSelect(deptName) {
  const sel = document.getElementById('preferredDoctor');
  if (!sel) return;
  sel.innerHTML = '';

  const dept    = DEPARTMENTS.find(d => d.name === deptName);
  const doctors = dept ? DOCTORS.filter(d => d.dept === dept.id) : [];

  if (!dept || doctors.length === 0) {
    const ph     = document.createElement('option');
    ph.value     = '';
    ph.textContent = dept ? 'No doctors available for this department' : 'Select department first';
    sel.appendChild(ph);
    return;
  }

  const ph     = document.createElement('option');
  ph.value     = '';
  ph.textContent = 'Select a doctor';
  sel.appendChild(ph);

  doctors.forEach(doc => {
    const opt       = document.createElement('option');
    opt.value       = doc.name;
    opt.textContent = `${doc.name} — ${doc.specialty}`;
    sel.appendChild(opt);
  });
}

// ============================================================
// ADMIN: STATS
// ============================================================

function renderAdminStats() {
  const el = document.getElementById('adminStats');
  if (!el) return;
  const list      = getAppointments();
  const total     = list.length;
  const pending   = list.filter(a => a.status === 'Pending').length;
  const confirmed = list.filter(a => a.status === 'Confirmed').length;
  const cancelled = list.filter(a => a.status === 'Cancelled').length;

  el.innerHTML = `
    <div class="astat-card"><div class="astat-icon icon-blue">📋</div><div><span class="astat-num">${total}</span><span class="astat-label">Total Appointments</span></div></div>
    <div class="astat-card"><div class="astat-icon icon-yellow">⏳</div><div><span class="astat-num">${pending}</span><span class="astat-label">Pending</span></div></div>
    <div class="astat-card"><div class="astat-icon icon-green">✅</div><div><span class="astat-num">${confirmed}</span><span class="astat-label">Confirmed</span></div></div>
    <div class="astat-card"><div class="astat-icon icon-red">❌</div><div><span class="astat-num">${cancelled}</span><span class="astat-label">Cancelled</span></div></div>
  `;
}

// ============================================================
// ADMIN: TABLE
// ============================================================

function getBadgeClass(status) {
  const map = { Confirmed: 'badge-confirmed', Cancelled: 'badge-cancelled' };
  return map[status] || 'badge-pending';
}

function renderTable(query) {
  const tbody  = document.getElementById('apptTableBody');
  const empty  = document.getElementById('emptyState');
  if (!tbody) return;

  let list = getAppointments();
  if (query) {
    const q = query.toLowerCase();
    list = list.filter(a =>
      a.patientName.toLowerCase().includes(q) ||
      a.referenceNumber.toLowerCase().includes(q) ||
      a.department.toLowerCase().includes(q)
    );
  }

  if (list.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }
  if (empty) empty.style.display = 'none';

  tbody.innerHTML = list.map(a => `
    <tr>
      <td><span class="ref-code">${a.referenceNumber}</span></td>
      <td>${esc(a.patientName)}</td>
      <td>${esc(a.department)}</td>
      <td>${esc(a.preferredDoctor)}</td>
      <td>${fmtDate(a.appointmentDate)}</td>
      <td>${esc(a.appointmentTime)}</td>
      <td><span class="badge ${getBadgeClass(a.status)}">${a.status}</span></td>
      <td>
        <div class="action-btns">
          ${a.status !== 'Confirmed' ? `<button class="btn btn-success btn-sm" onclick="actionConfirm('${a.referenceNumber}')">Confirm</button>` : ''}
          ${a.status !== 'Cancelled' ? `<button class="btn btn-ghost btn-sm" onclick="actionCancel('${a.referenceNumber}')">Cancel</button>` : ''}
          <button class="btn btn-danger btn-sm" onclick="actionDelete('${a.referenceNumber}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function refreshAdmin() {
  renderAdminStats();
  const q = document.getElementById('searchInput');
  renderTable(q ? q.value : '');
}

// ============================================================
// ADMIN: ROW ACTIONS (must be on window for onclick= to work)
// ============================================================

function actionConfirm(refNum) {
  updateStatus(refNum, 'Confirmed');
  refreshAdmin();
  toast('Appointment confirmed.', 'success');
}

function actionCancel(refNum) {
  if (!confirm('Cancel this appointment?')) return;
  updateStatus(refNum, 'Cancelled');
  refreshAdmin();
  toast('Appointment cancelled.');
}

function actionDelete(refNum) {
  if (!confirm('Delete this appointment? This cannot be undone.')) return;
  removeAppointment(refNum);
  refreshAdmin();
  toast('Appointment deleted.', 'error');
}

// ============================================================
// FORM: VALIDATION
// ============================================================

const REQUIRED_FIELDS = [
  { id: 'patientName',     errId: 'patientNameErr',     msg: 'Full name is required.' },
  { id: 'patientAge',      errId: 'patientAgeErr',      msg: 'Age is required.' },
  { id: 'patientSex',      errId: 'patientSexErr',      msg: 'Please select a sex.' },
  { id: 'contactNumber',   errId: 'contactNumberErr',   msg: 'Contact number is required.' },
  { id: 'emailAddress',    errId: 'emailAddressErr',    msg: 'Email address is required.' },
  { id: 'address',         errId: 'addressErr',         msg: 'Address is required.' },
  { id: 'department',      errId: 'departmentErr',      msg: 'Please select a department.' },
  { id: 'preferredDoctor', errId: 'preferredDoctorErr', msg: 'Please select a doctor.' },
  { id: 'appointmentDate', errId: 'appointmentDateErr', msg: 'Appointment date is required.' },
  { id: 'appointmentTime', errId: 'appointmentTimeErr', msg: 'Appointment time is required.' },
];

function clearFormErrors() {
  REQUIRED_FIELDS.forEach(f => {
    const el  = document.getElementById(f.id);
    const err = document.getElementById(f.errId);
    if (el)  el.classList.remove('is-err');
    if (err) err.textContent = '';
  });
}

function setError(fieldId, errId, msg) {
  const el  = document.getElementById(fieldId);
  const err = document.getElementById(errId);
  if (el)  el.classList.add('is-err');
  if (err) err.textContent = msg;
}

function validateForm() {
  clearFormErrors();
  let valid = true;

  REQUIRED_FIELDS.forEach(f => {
    const el = document.getElementById(f.id);
    if (el && !el.value.trim()) {
      setError(f.id, f.errId, f.msg);
      valid = false;
    }
  });

  // Age range check
  const ageEl = document.getElementById('patientAge');
  if (ageEl && ageEl.value) {
    const age = parseInt(ageEl.value, 10);
    if (isNaN(age) || age < 1 || age > 120) {
      setError('patientAge', 'patientAgeErr', 'Please enter a valid age (1–120).');
      valid = false;
    }
  }

  // Email format check
  const emailEl = document.getElementById('emailAddress');
  if (emailEl && emailEl.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
    setError('emailAddress', 'emailAddressErr', 'Please enter a valid email address.');
    valid = false;
  }

  // Date must not be in the past
  const dateEl = document.getElementById('appointmentDate');
  if (dateEl && dateEl.value) {
    const picked = new Date(dateEl.value + 'T00:00:00');
    const today  = new Date();
    today.setHours(0, 0, 0, 0);
    if (picked < today) {
      setError('appointmentDate', 'appointmentDateErr', 'Appointment date cannot be in the past.');
      valid = false;
    }
  }

  return valid;
}

function collectFormData() {
  return {
    patientName:      document.getElementById('patientName').value.trim(),
    age:              document.getElementById('patientAge').value.trim(),
    sex:              document.getElementById('patientSex').value,
    contactNumber:    document.getElementById('contactNumber').value.trim(),
    emailAddress:     document.getElementById('emailAddress').value.trim(),
    address:          document.getElementById('address').value.trim(),
    department:       document.getElementById('department').value,
    preferredDoctor:  document.getElementById('preferredDoctor').value,
    appointmentDate:  document.getElementById('appointmentDate').value,
    appointmentTime:  document.getElementById('appointmentTime').value,
    visitReason:      document.getElementById('visitReason').value.trim(),
  };
}

// ============================================================
// FORM: SUBMIT
// ============================================================

function handleSubmit(e) {
  e.preventDefault();
  if (!validateForm()) return;

  const data = collectFormData();
  const ref  = generateRefNumber();
  addAppointment({ referenceNumber: ref, ...data, status: 'Pending', createdAt: new Date().toISOString() });

  // Show success banner
  const banner = document.getElementById('bookingSuccess');
  const refEl  = document.getElementById('refNumber');
  if (banner && refEl) {
    refEl.textContent = ref;
    banner.style.display = 'flex';
    banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  document.getElementById('appointmentForm').reset();
  updateDoctorSelect('');
  refreshAdmin();
  toast(`Appointment booked! Ref: ${ref}`, 'success');

  // Auto-hide banner after 12 s
  setTimeout(() => { if (banner) banner.style.display = 'none'; }, 12000);
}

// ============================================================
// STATUS CHECKER
// ============================================================

function checkStatus() {
  const input  = document.getElementById('refInput');
  const result = document.getElementById('statusResult');
  if (!input || !result) return;

  const ref = input.value.trim().toUpperCase();
  if (!ref) { toast('Please enter a reference number.', 'error'); return; }

  const appt = getAppointments().find(a => a.referenceNumber === ref);
  result.style.display = 'block';

  if (!appt) {
    result.innerHTML = `
      <div class="not-found">
        <span class="nf-icon">🔍</span>
        <p>No appointment found for <strong>${esc(ref)}</strong></p>
        <p>Please double-check the reference number and try again.</p>
      </div>`;
    return;
  }

  result.innerHTML = `
    <div class="status-card">
      <div class="status-card-head">
        <div>
          <h3>${esc(appt.patientName)}</h3>
          <small>Reference: ${appt.referenceNumber}</small>
        </div>
        <span class="badge ${getBadgeClass(appt.status)}">${appt.status}</span>
      </div>
      <div class="status-card-body">
        <div class="status-details">
          <div class="detail-item"><label>Department</label><span>${esc(appt.department)}</span></div>
          <div class="detail-item"><label>Doctor</label><span>${esc(appt.preferredDoctor)}</span></div>
          <div class="detail-item"><label>Date</label><span>${fmtDate(appt.appointmentDate)}</span></div>
          <div class="detail-item"><label>Time</label><span>${esc(appt.appointmentTime)}</span></div>
          <div class="detail-item"><label>Contact</label><span>${esc(appt.contactNumber)}</span></div>
          ${appt.visitReason ? `<div class="detail-item full"><label>Reason / Notes</label><span>${esc(appt.visitReason)}</span></div>` : ''}
        </div>
      </div>
    </div>`;
}

// ============================================================
// TOAST
// ============================================================

function toast(msg, type) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className   = 'toast' + (type ? ' toast-' + type : '');
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3500);
}

// ============================================================
// UTILITIES
// ============================================================

function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtDate(str) {
  if (!str) return '';
  try {
    return new Date(str + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch { return str; }
}

// ============================================================
// NAVIGATION
// ============================================================

function setupNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const header    = document.getElementById('header');

  // Current page filename, e.g. "appointment.html" or "index.html"
  const page   = window.location.pathname.split('/').pop() || 'index.html';
  const isHome = page === 'index.html' || page === '';

  hamburger && hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks && navLinks.classList.toggle('open');
  });

  navLinks && navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger && hamburger.classList.remove('open');
      navLinks && navLinks.classList.remove('open');
    });
  });

  // Sub-pages: mark the exact matching link active on load
  if (!isHome && navLinks) {
    navLinks.querySelectorAll('a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === page);
    });
  }

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);

    // Home page only: highlight nav link for the visible section
    if (isHome && navLinks) {
      let current = '';
      document.querySelectorAll('section[id]').forEach(sec => {
        if (sec.getBoundingClientRect().top <= 80) current = sec.id;
      });
      if (current) {
        navLinks.querySelectorAll('a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + current);
        });
      }
    }
  }, { passive: true });
}

// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Render static sections
  renderServices();
  renderDoctors();
  populateDeptSelect();
  setupNav();

  // Set min date to today
  const dateInput = document.getElementById('appointmentDate');
  if (dateInput) {
    const d = new Date();
    dateInput.min = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  // Admin dashboard
  refreshAdmin();

  // Department → doctor cascade
  document.getElementById('department') &&
    document.getElementById('department').addEventListener('change', e => updateDoctorSelect(e.target.value));

  // Appointment form
  document.getElementById('appointmentForm') &&
    document.getElementById('appointmentForm').addEventListener('submit', handleSubmit);

  // Form reset: clear error states and doctor select
  document.getElementById('appointmentForm') &&
    document.getElementById('appointmentForm').addEventListener('reset', () => {
      updateDoctorSelect('');
      clearFormErrors();
      const banner = document.getElementById('bookingSuccess');
      if (banner) banner.style.display = 'none';
    });

  // Status checker
  document.getElementById('checkStatusBtn') &&
    document.getElementById('checkStatusBtn').addEventListener('click', checkStatus);

  document.getElementById('refInput') &&
    document.getElementById('refInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkStatus(); });

  // Admin search
  document.getElementById('searchInput') &&
    document.getElementById('searchInput').addEventListener('input', e => renderTable(e.target.value));

  // Load sample data
  document.getElementById('loadSampleBtn') &&
    document.getElementById('loadSampleBtn').addEventListener('click', () => {
      const existing = getAppointments();
      const seen     = new Set(existing.map(a => a.referenceNumber));
      const merged   = [...SAMPLE_APPOINTMENTS.filter(a => !seen.has(a.referenceNumber)), ...existing];
      saveAppointments(merged);
      refreshAdmin();
      toast('Sample data loaded!', 'success');
    });

  // Clear all data
  document.getElementById('clearDataBtn') &&
    document.getElementById('clearDataBtn').addEventListener('click', () => {
      if (!confirm('Clear all appointment data? This cannot be undone.')) return;
      localStorage.removeItem(STORAGE_KEY);
      refreshAdmin();
      toast('All data cleared.', 'error');
    });

  // Portal page init
  if (document.getElementById('portalRoot')) initPortal();

  // Login page init
  if (document.getElementById('loginRoot')) initLogin();
});

// ============================================================
// AUTH SYSTEM
// Demo-only: session stored in sessionStorage (cleared on tab close)
// ============================================================

const AUTH_KEY = 'tmc_session';

const STAFF_ACCOUNTS = [
  { username: 'admin',      password: 'admin123', role: 'admin',  name: 'System Administrator', doctorName: null },
  { username: 'dr.santos',  password: 'doc123',   role: 'doctor', name: 'Dr. Maria Santos',     doctorName: 'Dr. Maria Santos' },
  { username: 'dr.reyes',   password: 'doc123',   role: 'doctor', name: 'Dr. Jose Reyes',       doctorName: 'Dr. Jose Reyes' },
  { username: 'dr.lim',     password: 'doc123',   role: 'doctor', name: 'Dr. Ana Lim',          doctorName: 'Dr. Ana Lim' },
  { username: 'dr.cruz',    password: 'doc123',   role: 'doctor', name: 'Dr. Roberto Cruz',     doctorName: 'Dr. Roberto Cruz' },
  { username: 'dr.gomez',   password: 'doc123',   role: 'doctor', name: 'Dr. Patricia Gomez',   doctorName: 'Dr. Patricia Gomez' },
  { username: 'dr.torres',  password: 'doc123',   role: 'doctor', name: 'Dr. Michael Torres',   doctorName: 'Dr. Michael Torres' },
  { username: 'dr.ramos',   password: 'doc123',   role: 'doctor', name: 'Dr. Elena Ramos',      doctorName: 'Dr. Elena Ramos' },
  { username: 'dr.tan',     password: 'doc123',   role: 'doctor', name: 'Dr. Benjamin Tan',     doctorName: 'Dr. Benjamin Tan' },
];

function getAuth() {
  try { return JSON.parse(sessionStorage.getItem(AUTH_KEY)); }
  catch { return null; }
}

function setAuth(data) {
  sessionStorage.setItem(AUTH_KEY, JSON.stringify(data));
}

function clearAuth() {
  sessionStorage.removeItem(AUTH_KEY);
}

function requireAuth() {
  const auth = getAuth();
  if (!auth) { window.location.href = 'login.html'; return null; }
  return auth;
}

// ============================================================
// LOGIN PAGE
// ============================================================

function initLogin() {
  // Already logged in → skip to portal
  if (getAuth()) { window.location.href = 'portal.html'; return; }

  // Tab switcher
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  // Patient login: lookup by email
  document.getElementById('patientLoginForm') &&
    document.getElementById('patientLoginForm').addEventListener('submit', e => {
      e.preventDefault();
      const errEl = document.getElementById('patientLoginErr');
      const email = document.getElementById('patientEmail').value.trim().toLowerCase();
      if (!email) { errEl.textContent = 'Please enter your email address.'; return; }

      const found = getAppointments().filter(a => a.emailAddress.toLowerCase() === email);
      if (found.length === 0) {
        errEl.textContent = 'No appointments found for this email. Please check or book an appointment first.';
        return;
      }
      errEl.textContent = '';
      setAuth({ role: 'patient', email, name: found[0].patientName });
      window.location.href = 'portal.html';
    });

  // Staff login: username + password
  document.getElementById('staffLoginForm') &&
    document.getElementById('staffLoginForm').addEventListener('submit', e => {
      e.preventDefault();
      const errEl    = document.getElementById('staffLoginErr');
      const username = document.getElementById('staffUsername').value.trim().toLowerCase();
      const password = document.getElementById('staffPassword').value;
      const account  = STAFF_ACCOUNTS.find(a => a.username === username && a.password === password);
      if (!account) { errEl.textContent = 'Invalid username or password.'; return; }
      errEl.textContent = '';
      setAuth({ role: account.role, name: account.name, doctorName: account.doctorName, username: account.username });
      window.location.href = 'portal.html';
    });

  // Quick-fill demo credential buttons
  document.querySelectorAll('[data-fill-user]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('staffUsername').value = btn.dataset.fillUser;
      document.getElementById('staffPassword').value = btn.dataset.fillPass;
    });
  });
}

// ============================================================
// PORTAL PAGE
// ============================================================

function initPortal() {
  const auth = requireAuth();
  if (!auth) return;

  // Top bar user info
  const nameEl = document.getElementById('portalUserName');
  const roleEl = document.getElementById('portalUserRole');
  if (nameEl) nameEl.textContent = auth.name;
  if (roleEl) roleEl.textContent = auth.role === 'admin' ? 'Administrator' : auth.role === 'doctor' ? 'Doctor' : 'Patient';

  document.getElementById('logoutBtn') &&
    document.getElementById('logoutBtn').addEventListener('click', () => {
      clearAuth();
      window.location.href = 'login.html';
    });

  const root = document.getElementById('portalRoot');
  if (!root) return;

  if (auth.role === 'patient')      renderPatientPortal(root, auth);
  else if (auth.role === 'doctor')  renderDoctorPortal(root, auth);
  else                              renderAdminPortal(root, auth);
}

function refreshPortal() {
  const auth = getAuth();
  const root = document.getElementById('portalRoot');
  if (!auth || !root) return;
  if (auth.role === 'patient')      renderPatientPortal(root, auth);
  else if (auth.role === 'doctor')  renderDoctorPortal(root, auth);
  else                              renderAdminPortal(root, auth);
}

// ---- Patient Portal ----

function renderPatientPortal(root, auth) {
  const all       = getAppointments().filter(a => a.emailAddress.toLowerCase() === auth.email);
  const pending   = all.filter(a => a.status === 'Pending').length;
  const confirmed = all.filter(a => a.status === 'Confirmed').length;

  root.innerHTML = `
    <div class="portal-section">
      <div class="portal-section-head">
        <div>
          <h2>My Appointments</h2>
          <p>${all.length} appointment${all.length !== 1 ? 's' : ''} linked to <strong>${esc(auth.email)}</strong></p>
        </div>
        <a href="appointment.html" class="btn btn-primary">+ Book New Appointment</a>
      </div>
      <div class="portal-mini-stats">
        <div class="pmini-stat"><span class="pmini-num">${all.length}</span><span class="pmini-label">Total</span></div>
        <div class="pmini-stat pmini-yellow"><span class="pmini-num">${pending}</span><span class="pmini-label">Pending</span></div>
        <div class="pmini-stat pmini-green"><span class="pmini-num">${confirmed}</span><span class="pmini-label">Confirmed</span></div>
      </div>
      ${all.length === 0 ? `
        <div class="portal-empty">
          <span>📅</span>
          <p>No appointments found for this account.</p>
          <a href="appointment.html" class="btn btn-primary" style="margin-top:14px;">Book Your First Appointment</a>
        </div>` : `
        <div class="appt-cards">${all.map(renderApptCard).join('')}</div>`
      }
    </div>`;
}

function renderApptCard(a) {
  return `
    <div class="appt-card">
      <div class="appt-card-head">
        <div>
          <span class="ref-code">${a.referenceNumber}</span>
          <span class="badge ${getBadgeClass(a.status)}" style="margin-left:8px;">${a.status}</span>
        </div>
        <span class="appt-card-date">${fmtDate(a.appointmentDate)} &middot; ${esc(a.appointmentTime)}</span>
      </div>
      <div class="appt-card-body">
        <div class="appt-card-row"><span class="acr-label">Department</span><span>${esc(a.department)}</span></div>
        <div class="appt-card-row"><span class="acr-label">Doctor</span><span>${esc(a.preferredDoctor)}</span></div>
        ${a.visitReason ? `<div class="appt-card-row"><span class="acr-label">Reason</span><span>${esc(a.visitReason)}</span></div>` : ''}
      </div>
      ${a.status === 'Pending' ? `
        <div class="appt-card-foot">
          <button class="btn btn-danger btn-sm" onclick="patientCancelAppt('${a.referenceNumber}')">Cancel Appointment</button>
        </div>` : ''}
    </div>`;
}

function patientCancelAppt(refNum) {
  if (!confirm('Cancel this appointment?')) return;
  updateStatus(refNum, 'Cancelled');
  refreshPortal();
  toast('Appointment cancelled.', 'error');
}

// ---- Doctor Portal ----

function renderDoctorPortal(root, auth) {
  const all       = getAppointments().filter(a => a.preferredDoctor === auth.doctorName);
  const pending   = all.filter(a => a.status === 'Pending').length;
  const confirmed = all.filter(a => a.status === 'Confirmed').length;
  const todayStr  = new Date().toISOString().slice(0, 10);
  const todayApts = all.filter(a => a.appointmentDate === todayStr).length;

  root.innerHTML = `
    <div class="portal-section">
      <div class="portal-section-head">
        <div>
          <h2>My Patient Appointments</h2>
          <p>${all.length} appointment${all.length !== 1 ? 's' : ''} assigned to <strong>${esc(auth.name)}</strong></p>
        </div>
      </div>
      <div class="admin-stats" style="margin-bottom:28px;">
        <div class="astat-card"><div class="astat-icon icon-blue">📋</div><div><span class="astat-num">${all.length}</span><span class="astat-label">Total</span></div></div>
        <div class="astat-card"><div class="astat-icon icon-yellow">⏳</div><div><span class="astat-num">${pending}</span><span class="astat-label">Pending</span></div></div>
        <div class="astat-card"><div class="astat-icon icon-green">✅</div><div><span class="astat-num">${confirmed}</span><span class="astat-label">Confirmed</span></div></div>
        <div class="astat-card"><div class="astat-icon icon-blue">📅</div><div><span class="astat-num">${todayApts}</span><span class="astat-label">Today</span></div></div>
      </div>
      ${all.length === 0 ? `
        <div class="portal-empty"><span>📋</span><p>No appointments assigned to you yet.</p></div>` : `
        <div class="admin-table-card">
          <div class="table-scroll">${portalTableHTML(all, true)}</div>
        </div>`
      }
    </div>`;
}

// ---- Admin Portal ----

function renderAdminPortal(root) {
  const all       = getAppointments();
  const pending   = all.filter(a => a.status === 'Pending').length;
  const confirmed = all.filter(a => a.status === 'Confirmed').length;
  const cancelled = all.filter(a => a.status === 'Cancelled').length;

  root.innerHTML = `
    <div class="portal-section">
      <div class="portal-section-head">
        <div>
          <h2>Appointment Management</h2>
          <p>Full administrative view &mdash; ${all.length} total appointment${all.length !== 1 ? 's' : ''}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="pLoadSample">Load Sample Data</button>
          <button class="btn btn-ghost btn-sm" id="pClearData">Clear All Data</button>
        </div>
      </div>
      <div class="admin-stats" style="margin-bottom:28px;">
        <div class="astat-card"><div class="astat-icon icon-blue">📋</div><div><span class="astat-num">${all.length}</span><span class="astat-label">Total</span></div></div>
        <div class="astat-card"><div class="astat-icon icon-yellow">⏳</div><div><span class="astat-num">${pending}</span><span class="astat-label">Pending</span></div></div>
        <div class="astat-card"><div class="astat-icon icon-green">✅</div><div><span class="astat-num">${confirmed}</span><span class="astat-label">Confirmed</span></div></div>
        <div class="astat-card"><div class="astat-icon icon-red">❌</div><div><span class="astat-num">${cancelled}</span><span class="astat-label">Cancelled</span></div></div>
      </div>
      <div class="admin-table-card">
        <div class="table-toolbar">
          <h3>All Appointments</h3>
          <input type="text" id="portalSearch" class="search-input" placeholder="Search by name, reference, department…" />
        </div>
        <div class="table-scroll" id="portalTableWrap">
          ${portalTableHTML(all, false)}
        </div>
        ${all.length === 0 ? `<div class="empty-state"><span>📋</span><p>No appointments yet. <a href="appointment.html">Book one</a> or load sample data.</p></div>` : ''}
      </div>
    </div>`;

  document.getElementById('portalSearch') &&
    document.getElementById('portalSearch').addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      const filtered = getAppointments().filter(a =>
        a.patientName.toLowerCase().includes(q) ||
        a.referenceNumber.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q)
      );
      const wrap = document.getElementById('portalTableWrap');
      if (wrap) wrap.innerHTML = portalTableHTML(filtered, false);
    });

  document.getElementById('pLoadSample') &&
    document.getElementById('pLoadSample').addEventListener('click', () => {
      const existing = getAppointments();
      const seen = new Set(existing.map(a => a.referenceNumber));
      const merged = [...SAMPLE_APPOINTMENTS.filter(a => !seen.has(a.referenceNumber)), ...existing];
      saveAppointments(merged);
      refreshPortal();
      toast('Sample data loaded!', 'success');
    });

  document.getElementById('pClearData') &&
    document.getElementById('pClearData').addEventListener('click', () => {
      if (!confirm('Clear all appointment data? This cannot be undone.')) return;
      localStorage.removeItem(STORAGE_KEY);
      refreshPortal();
      toast('All data cleared.', 'error');
    });
}

// ---- Shared portal table ----

function portalTableHTML(list, doctorView) {
  if (list.length === 0) return '<div class="empty-state"><span>📋</span><p>No appointments found.</p></div>';
  return `
    <table class="appt-table">
      <thead><tr>
        <th>Reference #</th>
        <th>Patient Name</th>
        <th>Department</th>
        ${!doctorView ? '<th>Doctor</th>' : ''}
        <th>Date</th><th>Time</th><th>Status</th><th>Actions</th>
      </tr></thead>
      <tbody>${list.map(a => `
        <tr>
          <td><span class="ref-code">${a.referenceNumber}</span></td>
          <td>${esc(a.patientName)}</td>
          <td>${esc(a.department)}</td>
          ${!doctorView ? `<td>${esc(a.preferredDoctor)}</td>` : ''}
          <td>${fmtDate(a.appointmentDate)}</td>
          <td>${esc(a.appointmentTime)}</td>
          <td><span class="badge ${getBadgeClass(a.status)}">${a.status}</span></td>
          <td><div class="action-btns">
            ${a.status !== 'Confirmed' ? `<button class="btn btn-success btn-sm" onclick="portalConfirm('${a.referenceNumber}')">Confirm</button>` : ''}
            ${a.status !== 'Cancelled' ? `<button class="btn btn-ghost btn-sm" onclick="portalCancel('${a.referenceNumber}')">Cancel</button>` : ''}
            ${!doctorView ? `<button class="btn btn-danger btn-sm" onclick="portalDelete('${a.referenceNumber}')">Delete</button>` : ''}
          </div></td>
        </tr>`).join('')}
      </tbody>
    </table>`;
}

function portalConfirm(refNum) { updateStatus(refNum, 'Confirmed'); refreshPortal(); toast('Appointment confirmed.', 'success'); }
function portalCancel(refNum)  { if (!confirm('Cancel this appointment?')) return; updateStatus(refNum, 'Cancelled'); refreshPortal(); toast('Appointment cancelled.'); }
function portalDelete(refNum)  { if (!confirm('Delete this appointment?')) return; removeAppointment(refNum); refreshPortal(); toast('Appointment deleted.', 'error'); }
