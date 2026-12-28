(() => {
  const roleLabels = { alumno: 'Alumno', profesor: 'Profesor', admin: 'Administración' };
  const pageInfo = {
    inicio: ['Resumen', 'Un vistazo a la disponibilidad y a la actividad del sistema.'],
    reservas: ['Reservas', 'Consultá solicitudes y programá retiros de equipos.'],
    prestamos: ['Mis préstamos', 'Revisá equipos, vencimientos y devoluciones.'],
    falla: ['Reportar falla', 'Creá un reporte de ejemplo para una notebook.'],
    tickets: ['Mis tickets', 'Seguí los reportes y sus respuestas.'],
    perfil: ['Mi perfil', 'Preferencias y datos de la cuenta de demostración.'],
    usuarios: ['Usuarios y registros', 'Administrá cuentas y solicitudes de ejemplo.'],
    inventario: ['Inventario', 'Gestioná notebooks, carros y ubicaciones.'],
    circulacion: ['Entregas y devoluciones', 'Simulá retiros y confirmaciones de devolución.'],
    reservasAdmin: ['Reservas y préstamos', 'Revisá solicitudes y registrá retiros.'],
    ticketsAdmin: ['Fallas reportadas', 'Actualizá el seguimiento y respondé tickets.'],
    tardanzas: ['Demoras y bloqueos', 'Consultá demoras de ejemplo y el estado de las cuentas.'],
    backup: ['Copias de seguridad', 'Exportá o importá un archivo de esta simulación.']
  };
  const navigation = {
    alumno: [
      ['inicio', 'Inicio'], ['reservas', 'Reservas'], ['prestamos', 'Mis préstamos'],
      ['falla', 'Reportar falla'], ['tickets', 'Mis tickets'], ['perfil', 'Mi perfil']
    ],
    profesor: [
      ['inicio', 'Inicio'], ['reservas', 'Reservas y lotes'], ['prestamos', 'Mis préstamos'],
      ['falla', 'Reportar falla'], ['tickets', 'Mis tickets'], ['perfil', 'Mi perfil']
    ],
    admin: [
      ['inicio', 'Panel general'], ['usuarios', 'Usuarios y registros'], ['inventario', 'Inventario'],
      ['circulacion', 'Entregas y devoluciones'], ['reservasAdmin', 'Reservas y préstamos'],
      ['ticketsAdmin', 'Fallas reportadas'], ['tardanzas', 'Demoras y bloqueos'],
      ['backup', 'Copias de seguridad'], ['perfil', 'Mi perfil']
    ]
  };
  const demoUsers = {
    alumno: { id: 'U-101', name: 'Lucía Gómez', email: 'lucia.demo@alu.bue.edu.ar', role: 'alumno', course: '2° 14°' },
    profesor: { id: 'U-102', name: 'Martín Ferreyra', email: 'martin.demo@bue.edu.ar', role: 'profesor', course: '2° 14°' },
    admin: { id: 'U-103', name: 'Sofía Torres', email: 'sofia.demo@netmo.edu.ar', role: 'admin', course: '' }
  };
  const notice = document.getElementById('demoNotice');
  const view = document.getElementById('demoView');
  const pageTitle = document.getElementById('demoPageTitle');
  const pageSubtitle = document.getElementById('demoPageSubtitle');
  const nav = document.getElementById('demoNav');
  const roleBadge = document.getElementById('demoRoleBadge');
  const rolePicker = document.getElementById('demoRole');
  let role = 'alumno';
  let activeView = 'inicio';
  let noticeTimer;
  let inventoryQuery = '';
  let reservationQuery = '';
  let ticketQuery = '';
  let ticketFilter = '';
  let userQuery = '';
  let data = createSeed();

  function createSeed() {
    return {
      notebooks: [
        { id: 'NB-014', state: 'disponible', location: 'Aula 12', cart: 'Carro 1', battery: 96 },
        { id: 'NB-018', state: 'disponible', location: 'Aula 12', cart: 'Carro 1', battery: 84 },
        { id: 'NB-021', state: 'prestada', location: '—', cart: 'Carro 2', battery: 73, borrower: 'Martín Ferreyra' },
        { id: 'NB-027', state: 'disponible', location: 'Aula 8', cart: 'Carro 2', battery: 91 },
        { id: 'NB-031', state: 'mantenimiento', location: 'Taller', cart: 'Carro 3', battery: 42 },
        { id: 'NB-038', state: 'disponible', location: 'Aula 5', cart: 'Carro 4', battery: 88 },
        { id: 'NB-042', state: 'prestada', location: '—', cart: 'Carro 4', battery: 67, borrower: 'Lucía Gómez' },
        { id: 'NB-046', state: 'disponible', location: 'Aula 5', cart: 'Carro 4', battery: 100 }
      ],
      users: [
        { ...demoUsers.alumno, status: 'aprobado', banned: false },
        { ...demoUsers.profesor, status: 'aprobado', banned: false },
        { ...demoUsers.admin, status: 'aprobado', banned: false },
        { id: 'U-104', name: 'Camila Ruiz', email: 'camila.demo@alu.bue.edu.ar', role: 'alumno', course: '1° 8°', status: 'pendiente', banned: false },
        { id: 'U-105', name: 'Nicolás Pérez', email: 'nicolas.demo@gmail.com', role: 'profesor', course: '', status: 'pendiente', banned: false }
      ],
      reservations: [
        { id: 'RES-203', owner: 'U-104', ownerName: 'Camila Ruiz', role: 'alumno', kind: 'individual', course: '1° 8°', count: 1, date: '2026-12-30', state: 'pendiente' },
        { id: 'RES-204', owner: 'U-102', ownerName: 'Martín Ferreyra', role: 'profesor', kind: 'lote', course: '2° 14°', count: 3, date: '2026-12-29', state: 'aprobada' }
      ],
      loans: [
        { id: 'PRE-701', notebook: 'NB-042', owner: 'U-101', ownerName: 'Lucía Gómez', role: 'alumno', course: '2° 14°', state: 'activo', due: 'Hoy, 16:30' },
        { id: 'PRE-702', notebook: 'NB-021', owner: 'U-102', ownerName: 'Martín Ferreyra', role: 'profesor', course: '2° 14°', state: 'devolucion_pendiente', due: 'Hoy, 15:10' },
        { id: 'PRE-699', notebook: 'NB-038', owner: 'U-104', ownerName: 'Camila Ruiz', role: 'alumno', course: '1° 8°', state: 'devuelto', due: 'Ayer, 17:00', returned: 'Ayer, 16:42' }
      ],
      tickets: [
        { id: 'TCK-311', notebook: 'NB-042', owner: 'U-101', ownerName: 'Lucía Gómez', role: 'alumno', reason: 'La batería dura poco', description: 'El equipo se apaga después de unos minutos aunque marque carga.', state: 'abierto', replies: [{ author: 'NetMO', text: 'Recibimos el reporte y lo estamos revisando.' }] },
        { id: 'TCK-308', notebook: 'NB-031', owner: 'U-102', ownerName: 'Martín Ferreyra', role: 'profesor', reason: 'Problema con el teclado', description: 'Algunas teclas no responden.', state: 'progreso', replies: [{ author: 'Administración', text: 'El equipo quedó en revisión técnica.' }] }
      ],
      lateReturns: [
        { id: 'DEM-41', person: 'Camila Ruiz', notebook: 'NB-038', duration: '1 h 25 min', date: '12/12/2026' },
        { id: 'DEM-38', person: 'Martín Ferreyra', notebook: 'NB-021', duration: '35 min', date: '08/12/2026' }
      ],
      returns: [
        { id: 'DEV-90', notebook: 'NB-038', person: 'Camila Ruiz', date: 'Ayer, 16:42', state: 'Confirmada' }
      ],
      locations: ['Aula 12', 'Aula 8', 'Aula 5', 'Taller'],
      carts: ['Carro 1', 'Carro 2', 'Carro 3', 'Carro 4'],
      preferences: { emailNotifications: true, reminders: '15 minutos' }
    };
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function currentUser() {
    return demoUsers[role];
  }

  function notify(message, type = 'success') {
    clearTimeout(noticeTimer);
    notice.textContent = message;
    notice.className = `demo-notice demo-notice-${type}`;
    notice.hidden = false;
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 4200);
  }

  function statusLabel(status) {
    return ({
      disponible: 'Disponible', prestada: 'Prestada', mantenimiento: 'Mantenimiento',
      pendiente: 'Pendiente', aprobada: 'Aprobada', rechazada: 'Rechazada',
      activo: 'En curso', devolucion_pendiente: 'Devolución solicitada',
      devuelto: 'Devuelto', abierto: 'Abierto', progreso: 'En progreso',
        resuelto: 'Resuelto', aprobado: 'Aprobado', baneado: 'Bloqueado',
        cancelada: 'Cancelada', eliminado: 'Dado de baja'
    })[status] || status;
  }

  function statusClass(status) {
    if (['disponible', 'aprobada', 'aprobado', 'devuelto', 'resuelto'].includes(status)) return 'available';
    if (['prestada', 'progreso', 'activo'].includes(status)) return 'in-progress';
    if (['mantenimiento', 'rechazada', 'baneado'].includes(status)) return 'attention';
    return 'pending';
  }

  function badge(status) {
    return `<span class="demo-status demo-status-${statusClass(status)}">${escapeHtml(statusLabel(status))}</span>`;
  }

  function button(action, label, id = '', extra = '') {
    return `<button type="button" class="btn btn-sm ${extra}" data-action="${escapeHtml(action)}" ${id ? `data-id="${escapeHtml(id)}"` : ''}>${escapeHtml(label)}</button>`;
  }

  function metric(label, value, note, color = '') {
    return `<article class="demo-metric"><span class="demo-metric-label">${escapeHtml(label)}</span><strong class="${color}">${escapeHtml(value)}</strong><span class="demo-metric-note">${escapeHtml(note)}</span></article>`;
  }

  function panel(title, content, eyebrow = '') {
    return `<section class="demo-panel"><div class="demo-panel-heading"><div>${eyebrow ? `<p class="demo-eyebrow">${escapeHtml(eyebrow)}</p>` : ''}<h2>${escapeHtml(title)}</h2></div></div>${content}</section>`;
  }

  function emptyState(message) {
    return `<div class="demo-empty"><span aria-hidden="true">◇</span><p>${escapeHtml(message)}</p></div>`;
  }

  function renderTable(headers, rows, emptyMessage) {
    if (!rows.length) return emptyState(emptyMessage);
    return `<div class="demo-table-wrap"><table class="demo-table"><thead><tr>${headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  }

  function renderNavigation() {
    nav.innerHTML = navigation[role].map(([key, label]) => `
      <button type="button" class="demo-nav-link ${key === activeView ? 'demo-nav-link-active' : ''}"
        data-view="${key}" ${key === activeView ? 'aria-current="page"' : ''}>${escapeHtml(label)}</button>`).join('');
  }

  function setView(name) {
    if (!pageInfo[name] || !navigation[role].some(([key]) => key === name)) return;
    activeView = name;
    render();
    document.getElementById('demoContent').focus({ preventScroll: true });
  }

  function render() {
    const [title, subtitle] = pageInfo[activeView] || pageInfo.inicio;
    const user = currentUser();
    document.documentElement.dataset.role = role;
    pageTitle.textContent = title;
    pageSubtitle.textContent = subtitle;
    roleBadge.textContent = roleLabels[role];
    rolePicker.value = role;
    renderNavigation();
    view.innerHTML = ({
      inicio: renderHome,
      reservas: renderReservations,
      prestamos: renderLoans,
      falla: renderFaultReport,
      tickets: renderTickets,
      perfil: renderProfile,
      usuarios: renderUsers,
      inventario: renderInventory,
      circulacion: renderCirculation,
      reservasAdmin: renderAdminReservations,
      ticketsAdmin: renderAdminTickets,
      tardanzas: renderLateReturns,
      backup: renderBackup
    })[activeView]?.() || renderHome();
    document.title = `NetMO · ${title} · Demo`;
    if (user) document.querySelector('.demo-sidebar-note p').textContent =
      `Sesión de muestra: ${user.name}. Podés cambiar de rol cuando quieras.`;
  }

  function renderHome() {
    const available = data.notebooks.filter((notebook) => notebook.state === 'disponible').length;
    const activeLoans = data.loans.filter((loan) => loan.state !== 'devuelto');
    const ownReservations = data.reservations.filter((reservation) => reservation.owner === currentUser().id && !['rechazada'].includes(reservation.state));
    const greeting = role === 'admin' ? 'Un panel para coordinar el servicio.' :
      role === 'profesor' ? 'Tus equipos y cursos, en un solo lugar.' : 'Consultá equipos y organizá tus préstamos.';
    const availableRows = data.notebooks.filter((notebook) => notebook.state === 'disponible').slice(0, 5).map((notebook) => `
      <tr><td><span class="demo-device-id">${escapeHtml(notebook.id)}</span></td><td>${escapeHtml(notebook.location)}</td>
      <td>${escapeHtml(notebook.cart)}</td><td>${badge(notebook.state)}</td></tr>`);
    const personalActivity = role === 'admin'
      ? `<p>Hay <strong>${data.users.filter((item) => item.status === 'pendiente').length}</strong> solicitudes para revisar y <strong>${data.reservations.filter((item) => item.state === 'pendiente').length}</strong> reservas pendientes.</p>
        <div class="demo-quick-actions">${button('go', 'Revisar solicitudes', 'usuarios', 'btn-primary')}${button('go', 'Gestionar inventario', 'inventario')}</div>`
      : `<p>Tenés <strong>${activeLoans.filter((loan) => loan.owner === currentUser().id).length}</strong> préstamos activos y <strong>${ownReservations.length}</strong> reservas en seguimiento.</p>
        <div class="demo-quick-actions">${button('go', 'Crear una reserva', 'reservas', 'btn-primary')}${button('go', 'Ver mis préstamos', 'prestamos')}</div>`;
    return `
      <section class="demo-hero"><div><p class="demo-eyebrow">${escapeHtml(roleLabels[role])}</p>
        <h2>Hola, ${escapeHtml(currentUser().name.split(' ')[0])}.</h2><p>${escapeHtml(greeting)}</p></div>
        <span class="demo-hero-mark" aria-hidden="true">NM</span></section>
      <section class="demo-metrics" aria-label="Resumen del inventario">
        ${metric('Equipos en inventario', data.notebooks.length, 'En el entorno de ejemplo')}
        ${metric('Disponibles', available, 'Listos para asignar', 'demo-green')}
        ${metric('En préstamo', activeLoans.length, 'Con seguimiento de devolución', 'demo-blue')}
        ${metric('En revisión', data.notebooks.filter((item) => item.state === 'mantenimiento').length, 'Fuera de circulación', 'demo-orange')}
      </section>
      <div class="demo-dashboard-grid">
        ${panel('Disponibilidad de notebooks', renderTable(['Notebook', 'Ubicación', 'Carro', 'Estado'], availableRows, 'No hay equipos disponibles en la muestra.'), 'Inventario')}
        ${panel('Actividad y accesos rápidos', personalActivity, 'Tu espacio')}
      </div>
      <div class="demo-demo-callout"><strong>Solo simulación</strong><span>Las acciones modifican datos ficticios en esta pestaña. Al recargar, vuelve la muestra inicial.</span></div>`;
  }

  function reservationForm() {
    const isProfessor = role === 'profesor';
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateMin = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
    const dateValue = new Date(tomorrow.getTime() + 86400000);
    const dateDefault = `${dateValue.getFullYear()}-${String(dateValue.getMonth() + 1).padStart(2, '0')}-${String(dateValue.getDate()).padStart(2, '0')}`;
    return `<form class="demo-form" data-form="reservation">
      <div class="demo-form-grid">
        <label>Tipo de solicitud<select name="kind"><option value="individual">Reserva individual</option>${isProfessor ? '<option value="lote">Lote para un curso</option>' : ''}</select></label>
        <label>Curso y división<input name="course" value="${escapeHtml(currentUser().course)}" maxlength="20" required placeholder="Ej.: 2° 14°"></label>
        <label>Fecha de retiro<input type="date" name="date" min="${dateMin}" value="${dateDefault}" required></label>
        <label>${isProfessor ? 'Cantidad de notebooks' : 'Cantidad'}<input name="count" type="number" min="1" max="${isProfessor ? '30' : '1'}" value="1" required></label>
        <label class="demo-form-wide">Motivo (opcional)<input name="reason" maxlength="120" placeholder="¿Para qué necesitás el equipo?"></label>
      </div>
      ${isProfessor ? '<p class="demo-form-hint">Los lotes para curso completo requieren al menos 3 equipos y aprobación administrativa.</p>' : ''}
      <button class="btn btn-primary" type="submit">Enviar solicitud de demostración</button>
    </form>`;
  }

  function reservationRows(reservations, admin = false) {
    return reservations.map((reservation) => {
      const actions = admin && reservation.state === 'pendiente'
        ? `${button('approve-reservation', 'Aprobar', reservation.id, 'btn-primary')} ${button('reject-reservation', 'Rechazar', reservation.id)}`
        : admin && reservation.state === 'aprobada'
          ? button('checkout-reservation', 'Registrar retiro', reservation.id, 'btn-primary')
          : !admin && ['pendiente', 'aprobada'].includes(reservation.state)
            ? button('cancel-reservation', 'Cancelar', reservation.id)
            : '';
      return `<tr><td class="demo-device-id">${escapeHtml(reservation.id)}</td>${admin ? `<td>${escapeHtml(reservation.ownerName)}<span class="demo-secondary">${escapeHtml(roleLabels[reservation.role])}</span></td>` : ''}
        <td>${escapeHtml(reservation.kind === 'lote' ? 'Lote' : 'Individual')}</td><td>${escapeHtml(reservation.course)}</td>
        <td>${escapeHtml(String(reservation.count))}</td><td>${escapeHtml(reservation.date)}</td><td>${badge(reservation.state)}</td><td>${actions || '—'}</td></tr>`;
    });
  }

  function renderReservations() {
    const own = data.reservations.filter((reservation) => reservation.owner === currentUser().id);
    const rows = reservationRows(own);
    return `<div class="demo-content-grid">${panel('Nueva reserva', reservationForm(), 'Solicitud de equipo')}
      ${panel('Mis solicitudes', renderTable(['Código', 'Tipo', 'Curso', 'Equipos', 'Retiro', 'Estado', 'Seguimiento'], rows, 'Todavía no tenés reservas en la muestra.'), 'Historial')}</div>`;
  }

  function renderLoans() {
    const ownLoans = data.loans.filter((loan) => loan.owner === currentUser().id);
    const rows = ownLoans.map((loan) => `<tr><td class="demo-device-id">${escapeHtml(loan.id)}</td><td>${escapeHtml(loan.notebook)}</td>
      <td>${escapeHtml(loan.course || '—')}</td><td>${escapeHtml(loan.due)}</td><td>${badge(loan.state)}</td>
      <td>${loan.state === 'activo' ? button('request-return', 'Solicitar devolución', loan.id) : loan.state === 'devolucion_pendiente' ? 'Esperando recepción' : `Devuelto · ${escapeHtml(loan.returned || 'Ayer')}`}</td></tr>`);
    return panel('Préstamos de ejemplo', renderTable(['Préstamo', 'Notebook', 'Curso', 'Vencimiento', 'Estado', 'Acción'], rows, 'No tenés préstamos en la muestra.'), 'Seguimiento personal');
  }

  function renderFaultReport() {
    const options = data.notebooks.filter((notebook) => notebook.state !== 'mantenimiento')
      .map((notebook) => `<option value="${escapeHtml(notebook.id)}">${escapeHtml(notebook.id)} · ${escapeHtml(notebook.state)}</option>`).join('');
    return `<div class="demo-content-grid">${panel('Crear reporte', `<form class="demo-form" data-form="ticket">
      <label>Notebook<select name="notebook" required>${options}</select></label>
      <label>Motivo<select name="reason" required><option value="">Elegí un motivo</option><option>Problema con la batería</option><option>Problema con el teclado</option><option>No enciende</option><option>Otro</option></select></label>
      <label>Descripción<textarea name="description" rows="4" maxlength="500" required placeholder="Contanos qué pasó y cuándo lo notaste."></textarea></label>
      <p class="demo-form-hint">El reporte y el estado del equipo solo se simulan en esta página.</p>
      <button class="btn btn-primary" type="submit">Enviar reporte de ejemplo</button>
    </form>`, 'Soporte')}${panel('Qué ocurre después', '<ol class="demo-steps"><li>El reporte queda registrado en tus tickets.</li><li>Administración puede cambiar su estado.</li><li>Las respuestas aparecen en el seguimiento.</li></ol>')}</div>`;
  }

  function ticketThread(ticket) {
    const replies = ticket.replies.map((reply) => `<li><strong>${escapeHtml(reply.author)}</strong><p>${escapeHtml(reply.text)}</p></li>`).join('');
    return `<details class="demo-thread"><summary>Ver conversación (${ticket.replies.length})</summary><ul>${replies || '<li>Sin respuestas todavía.</li>'}</ul>
      <form class="demo-inline-form" data-form="reply" data-id="${escapeHtml(ticket.id)}">
        <label class="demo-visually-hidden" for="reply-${escapeHtml(ticket.id)}">Responder al ticket ${escapeHtml(ticket.id)}</label>
        <input id="reply-${escapeHtml(ticket.id)}" name="message" maxlength="300" required placeholder="Escribí una respuesta">
        <button class="btn btn-sm" type="submit">Enviar</button>
      </form></details>`;
  }

  function renderTickets() {
    const own = data.tickets.filter((ticket) => ticket.owner === currentUser().id);
    const rows = own.map((ticket) => `<tr><td class="demo-device-id">${escapeHtml(ticket.id)}</td><td>${escapeHtml(ticket.notebook)}</td>
      <td>${escapeHtml(ticket.reason)}</td><td>${badge(ticket.state)}</td><td>${ticketThread(ticket)}</td></tr>`);
    return panel('Mis reportes', renderTable(['Ticket', 'Notebook', 'Motivo', 'Estado', 'Seguimiento'], rows, 'Todavía no enviaste reportes en la muestra.'), 'Fallas');
  }

  function renderProfile() {
    const user = currentUser();
    return `<div class="demo-content-grid">${panel('Datos de la cuenta', `<form class="demo-form" data-form="profile">
      <label>Nombre y apellido<input name="name" maxlength="80" value="${escapeHtml(user.name)}" required></label>
      <label>Correo electrónico<input value="${escapeHtml(user.email)}" disabled></label>
      ${role !== 'admin' ? `<label>Curso de referencia<input name="course" maxlength="20" value="${escapeHtml(user.course)}"></label>` : ''}
      <button class="btn btn-primary" type="submit">Guardar cambios de ejemplo</button></form>`, 'Perfil')}
      ${panel('Preferencias', `<form class="demo-form" data-form="preferences">
        <label class="demo-check-row"><input type="checkbox" name="emailNotifications" ${data.preferences.emailNotifications ? 'checked' : ''}> Recibir avisos por correo (simulados)</label>
        <label>Recordatorio de devolución<select name="reminders"><option ${data.preferences.reminders === 'Sin recordatorio' ? 'selected' : ''}>Sin recordatorio</option><option ${data.preferences.reminders === '15 minutos' ? 'selected' : ''}>15 minutos</option><option ${data.preferences.reminders === '30 minutos' ? 'selected' : ''}>30 minutos</option><option ${data.preferences.reminders === '60 minutos' ? 'selected' : ''}>60 minutos</option></select></label>
        <button class="btn btn-primary" type="submit">Guardar preferencias</button></form>`, 'Configuración')}
      ${panel('Cambio de contraseña', `<form class="demo-form" data-form="password">
        <label>Nueva contraseña<input type="password" name="password" minlength="8" maxlength="50" required autocomplete="new-password"></label>
        <label>Repetir contraseña<input type="password" name="confirmation" minlength="8" maxlength="50" required autocomplete="new-password"></label>
        <button class="btn" type="submit">Simular cambio</button><p class="demo-form-hint">No se almacena ninguna contraseña.</p></form>`, 'Seguridad')}</div>`;
  }

  function userActions(user) {
    if (user.status === 'eliminado') return 'Datos anonimizados';
    if (user.status === 'pendiente') return `${button('approve-user', 'Aprobar', user.id, 'btn-primary')} ${button('reject-user', 'Rechazar', user.id)}`;
    if (user.status === 'rechazado') return 'Solicitud rechazada';
    const deleteAction = user.role === 'admin' ? '' : button('delete-user', 'Dar de baja', user.id);
    return `${button('toggle-ban', user.banned ? 'Desbloquear' : 'Bloquear', user.id)} <select class="demo-inline-select" data-action="change-role" data-id="${escapeHtml(user.id)}" aria-label="Cambiar rol de ${escapeHtml(user.name)}">${['alumno', 'profesor', 'admin'].map((item) => `<option value="${item}" ${item === user.role ? 'selected' : ''}>${roleLabels[item]}</option>`).join('')}</select> ${deleteAction}`;
  }

  function renderUsers() {
    const filtered = data.users.filter((user) => `${user.name} ${user.email} ${user.role} ${user.status}`.toLowerCase().includes(userQuery.toLowerCase()));
    const rows = filtered.map((user) => `<tr><td>${escapeHtml(user.name)}<span class="demo-secondary">${escapeHtml(user.email)}</span></td>
      <td>${escapeHtml(roleLabels[user.role])}</td><td>${badge(user.banned ? 'baneado' : user.status)}</td><td>${userActions(user)}</td></tr>`);
    const filter = `<label class="demo-filter">Buscar usuario<input type="search" data-filter="users" value="${escapeHtml(userQuery)}" placeholder="Nombre, correo o rol"></label>`;
    return `<div class="demo-content-grid">${panel('Cuentas y solicitudes', filter + renderTable(['Persona', 'Rol', 'Estado', 'Acciones'], rows, 'No hay usuarios que coincidan.'), 'Administración')}
      ${panel('Crear cuenta de ejemplo', `<form class="demo-form" data-form="user">
        <label>Nombre y apellido<input name="name" maxlength="80" required></label>
        <label>Correo electrónico<input name="email" type="email" maxlength="100" required></label>
        <label>Rol<select name="role"><option value="alumno">Alumno</option><option value="profesor">Profesor</option><option value="admin">Administración</option></select></label>
        <button class="btn btn-primary" type="submit">Agregar cuenta ficticia</button>
      </form>`, 'Alta administrativa')}</div>`;
  }

  function renderInventory() {
    const filtered = data.notebooks.filter((notebook) => `${notebook.id} ${notebook.state} ${notebook.location} ${notebook.cart}`.toLowerCase().includes(inventoryQuery.toLowerCase()));
    const rows = filtered.map((notebook) => `<tr><td class="demo-device-id">${escapeHtml(notebook.id)}</td>
      <td><select class="demo-inline-select" data-action="notebook-state" data-id="${escapeHtml(notebook.id)}" aria-label="Estado de ${escapeHtml(notebook.id)}">${['disponible', 'prestada', 'mantenimiento'].map((item) => `<option value="${item}" ${notebook.state === item ? 'selected' : ''}>${statusLabel(item)}</option>`).join('')}</select></td>
      <td><select class="demo-inline-select" data-action="notebook-location" data-id="${escapeHtml(notebook.id)}" aria-label="Ubicación de ${escapeHtml(notebook.id)}">${data.locations.map((location) => `<option ${notebook.location === location ? 'selected' : ''}>${escapeHtml(location)}</option>`).join('')}<option ${notebook.location === '—' ? 'selected' : ''}>—</option></select></td>
      <td><select class="demo-inline-select" data-action="notebook-cart" data-id="${escapeHtml(notebook.id)}" aria-label="Carro de ${escapeHtml(notebook.id)}">${data.carts.map((cart) => `<option ${notebook.cart === cart ? 'selected' : ''}>${escapeHtml(cart)}</option>`).join('')}</select></td>
      <td><label class="demo-battery-label"><input type="number" min="0" max="100" value="${escapeHtml(String(notebook.battery))}" data-action="notebook-battery" data-id="${escapeHtml(notebook.id)}" aria-label="Carga de ${escapeHtml(notebook.id)} en porcentaje">%</label></td></tr>`);
    const filter = `<label class="demo-filter">Buscar equipo<input type="search" data-filter="inventory" value="${escapeHtml(inventoryQuery)}" placeholder="Código, estado, carro o ubicación"></label>`;
    return `<div class="demo-inventory-summary">${metric('Notebooks', data.notebooks.length, 'Incluye todos los estados')}${metric('Carros', data.carts.length, 'Ubicaciones de muestra')}${metric('Disponibles', data.notebooks.filter((item) => item.state === 'disponible').length, 'Listas para asignar', 'demo-green')}</div>
      ${panel('Inventario de notebooks', filter + renderTable(['Equipo', 'Estado', 'Ubicación', 'Carro', 'Carga'], rows, 'No hay equipos que coincidan.'), 'Control de equipos')}
      <div class="demo-content-grid demo-admin-forms">
        ${panel('Agregar notebook', `<form class="demo-form" data-form="notebook"><label>Código del equipo<input name="id" maxlength="20" placeholder="NB-050" required></label>
          <label>Ubicación<select name="location">${data.locations.map((location) => `<option>${escapeHtml(location)}</option>`).join('')}</select></label>
          <label>Carro<select name="cart">${data.carts.map((cart) => `<option>${escapeHtml(cart)}</option>`).join('')}</select></label>
          <button class="btn btn-primary" type="submit">Agregar a la muestra</button></form>`)}
        ${panel('Carros y ubicaciones', `<form class="demo-form demo-inline-form" data-form="location"><label>Nueva ubicación<input name="name" maxlength="50" required placeholder="Aula 16"></label><button class="btn btn-sm" type="submit">Agregar ubicación</button></form>
          <form class="demo-form demo-inline-form" data-form="cart"><label>Nuevo carro<input name="name" maxlength="30" required placeholder="Carro 5"></label><button class="btn btn-sm" type="submit">Agregar carro</button></form>
          <h3 class="demo-subheading">Carros registrados</h3><ul class="demo-asset-list">${data.carts.map((cart) => `<li><label><span class="demo-visually-hidden">Nombre de ${escapeHtml(cart)}</span><input value="${escapeHtml(cart)}" maxlength="30" data-cart-name="${escapeHtml(cart)}"></label>${button('rename-cart', 'Guardar', cart)}${button('delete-cart', 'Eliminar', cart)}</li>`).join('')}</ul>
          <p class="demo-form-hint">Ubicaciones: ${data.locations.map(escapeHtml).join(' · ')}</p>`)}
      </div>`;
  }

  function renderCirculation() {
    const active = data.loans.filter((loan) => loan.state !== 'devuelto').map((loan) => `<tr><td class="demo-device-id">${escapeHtml(loan.id)}</td>
      <td>${escapeHtml(loan.notebook)}</td><td>${escapeHtml(loan.ownerName)}</td><td>${escapeHtml(loan.course || '—')}</td>
      <td>${badge(loan.state)}</td><td>${loan.state === 'devuelto' ? '—' : button('confirm-return', 'Confirmar devolución', loan.id, 'btn-primary')}</td></tr>`);
    const returned = data.returns.map((item) => `<tr><td>${escapeHtml(item.id)}</td><td>${escapeHtml(item.notebook)}</td><td>${escapeHtml(item.person)}</td><td>${escapeHtml(item.date)}</td><td>${escapeHtml(item.state)}</td></tr>`);
    return `${panel('Préstamos activos', renderTable(['Préstamo', 'Notebook', 'Persona', 'Curso', 'Estado', 'Acción'], active, 'No hay préstamos activos.'))}
      ${panel('Historial de devoluciones', renderTable(['Registro', 'Notebook', 'Persona', 'Confirmación', 'Estado'], returned, 'Todavía no se confirmaron devoluciones.'), 'Registro de ejemplo')}`;
  }

  function renderAdminReservations() {
    const filtered = data.reservations.filter((reservation) => `${reservation.id} ${reservation.ownerName} ${reservation.course} ${reservation.state} ${reservation.kind}`.toLowerCase().includes(reservationQuery.toLowerCase()));
    const rows = reservationRows(filtered, true);
    const filter = `<label class="demo-filter">Buscar solicitud<input type="search" data-filter="reservations" value="${escapeHtml(reservationQuery)}" placeholder="Persona, curso, tipo o estado"></label>`;
    return panel('Solicitudes de reserva', filter + renderTable(['Código', 'Persona', 'Tipo', 'Curso', 'Equipos', 'Retiro', 'Estado', 'Acciones'], rows, 'No hay solicitudes que coincidan.'), 'Revisar y registrar');
  }

  function renderAdminTickets() {
    const filtered = data.tickets.filter((ticket) => (!ticketFilter || ticket.state === ticketFilter)
      && `${ticket.id} ${ticket.ownerName} ${ticket.notebook} ${ticket.reason} ${ticket.description} ${ticket.state}`.toLowerCase().includes(ticketQuery.toLowerCase()));
    const rows = filtered.map((ticket) => `<tr><td class="demo-device-id">${escapeHtml(ticket.id)}</td>
      <td>${escapeHtml(ticket.ownerName)}<span class="demo-secondary">${escapeHtml(roleLabels[ticket.role])}</span></td>
      <td>${escapeHtml(ticket.notebook)}</td><td>${escapeHtml(ticket.reason)}<span class="demo-secondary">${escapeHtml(ticket.description)}</span></td>
      <td><select class="demo-inline-select" data-action="ticket-state" data-id="${escapeHtml(ticket.id)}" aria-label="Estado del ticket ${escapeHtml(ticket.id)}">${['abierto', 'progreso', 'resuelto'].map((item) => `<option value="${item}" ${ticket.state === item ? 'selected' : ''}>${statusLabel(item)}</option>`).join('')}</select></td>
      <td>${ticketThread(ticket)}</td></tr>`);
    const filters = `<div class="demo-filter-row"><label class="demo-filter">Buscar reporte<input type="search" data-filter="tickets" value="${escapeHtml(ticketQuery)}" placeholder="Persona, equipo, motivo o estado"></label>
      <label class="demo-filter">Filtrar estado<select data-filter="ticket-state"><option value="">Todos los estados</option>${['abierto', 'progreso', 'resuelto'].map((item) => `<option value="${item}" ${ticketFilter === item ? 'selected' : ''}>${statusLabel(item)}</option>`).join('')}</select></label></div>`;
    return panel('Tickets de todos los roles', filters + renderTable(['Ticket', 'Solicitante', 'Notebook', 'Reporte', 'Estado', 'Conversación'], rows, 'No hay reportes que coincidan.'), 'Soporte');
  }

  function renderLateReturns() {
    const usersWithLateReturns = data.users.filter((user) => data.lateReturns.some((item) => item.person === user.name));
    const rows = usersWithLateReturns.map((user) => {
      const count = data.lateReturns.filter((item) => item.person === user.name).length;
      return `<tr><td>${escapeHtml(user.name)}</td><td>${escapeHtml(roleLabels[user.role])}</td><td>${count}</td>
        <td>${badge(user.banned ? 'baneado' : 'aprobado')}</td><td>${button('toggle-ban', user.banned ? 'Desbloquear cuenta' : 'Simular bloqueo', user.id)}</td></tr>`;
    });
    const history = data.lateReturns.map((item) => `<tr><td>${escapeHtml(item.person)}</td><td>${escapeHtml(item.notebook)}</td><td>${escapeHtml(item.date)}</td><td>${escapeHtml(item.duration)}</td></tr>`);
    return `<div class="demo-content-grid">${panel('Resumen por usuario', renderTable(['Persona', 'Rol', 'Demoras', 'Cuenta', 'Acción'], rows, 'Todavía no hay demoras registradas.'), 'Seguimiento')}
      ${panel('Historial completo', renderTable(['Persona', 'Notebook', 'Fecha', 'Tiempo de demora'], history, 'No hay eventos en la muestra.'), 'Datos ficticios')}</div>
      <p class="demo-form-hint">La muestra incluye demoras previas para poder probar el bloqueo y desbloqueo. No se aplica ninguna sanción real.</p>`;
  }

  function renderBackup() {
    return `<div class="demo-content-grid">${panel('Exportar muestra', `<p>Descargá un archivo JSON con el estado ficticio actual de esta pestaña.</p>
      <button type="button" class="btn btn-primary" data-action="export-backup">Descargar copia de demostración</button>`, 'Copia local')}
      ${panel('Importar una copia de demo', `<form class="demo-form" data-form="restore">
        <label>Archivo JSON<input type="file" name="file" accept="application/json,.json" required></label>
        <p class="demo-form-hint">Solo se aceptan archivos JSON de hasta 1 MB con las listas de datos de la demo.</p>
        <button class="btn" type="submit">Cargar copia en esta pestaña</button></form>`, 'Restauración local')}
      ${panel('Volver a la muestra inicial', `<p>Descartá los cambios de esta pestaña y recuperá los ejemplos ficticios originales.</p>
        ${button('reset-demo', 'Restaurar datos de ejemplo')}`, 'Reinicio')}</div>`;
  }

  function nextId(prefix, list, key = 'id') {
    const number = list.reduce((max, item) => {
      const match = String(item[key] || '').match(/(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0) + 1;
    return `${prefix}-${number}`;
  }

  function handleReservation(form) {
    const values = Object.fromEntries(new FormData(form));
    const count = Number(values.count);
    if (!values.course.trim()) return notify('Ingresá el curso y la división.', 'warn');
    if (values.kind === 'lote' && (role !== 'profesor' || count < 3)) {
      return notify('Los lotes para curso completo requieren al menos 3 notebooks.', 'warn');
    }
    if (role === 'profesor' && values.kind === 'individual' && count > 2) {
      return notify('Las reservas individuales de profesores son de hasta 2 equipos; para más, elegí un lote.', 'warn');
    }
    if (role === 'alumno' && count !== 1) return notify('Cada reserva de alumno es para una notebook.', 'warn');
    data.reservations.unshift({
      id: nextId('RES', data.reservations), owner: currentUser().id, ownerName: currentUser().name,
      role, kind: values.kind, course: values.course.trim(), count, date: values.date, state: 'pendiente',
      reason: values.reason.trim()
    });
    notify('La solicitud quedó pendiente en esta simulación.');
    render();
  }

  function handleTicket(form) {
    const values = Object.fromEntries(new FormData(form));
    const ticket = {
      id: nextId('TCK', data.tickets), notebook: values.notebook, owner: currentUser().id,
      ownerName: currentUser().name, role, reason: values.reason, description: values.description.trim(),
      state: 'abierto', replies: []
    };
    data.tickets.unshift(ticket);
    const notebook = data.notebooks.find((item) => item.id === ticket.notebook);
    if (notebook && notebook.state === 'disponible') {
      notebook.state = 'mantenimiento';
      notebook.location = 'Taller';
    }
    notify('Se creó el ticket ficticio y quedó disponible en el seguimiento.');
    setView('tickets');
  }

  function handleReply(form) {
    const ticket = data.tickets.find((item) => item.id === form.dataset.id);
    const message = new FormData(form).get('message').trim();
    if (!ticket || !message) return;
    ticket.replies.push({ author: role === 'admin' ? 'Administración (demo)' : `${currentUser().name} (demo)`, text: message });
    if (role === 'admin' && ticket.state === 'abierto') ticket.state = 'progreso';
    notify('La respuesta se agregó a la conversación ficticia.');
    render();
  }

  function handleProfile(form) {
    const values = Object.fromEntries(new FormData(form));
    Object.assign(currentUser(), { name: values.name.trim(), course: values.course || currentUser().course });
    const storedUser = data.users.find((item) => item.id === currentUser().id);
    if (storedUser) Object.assign(storedUser, { name: currentUser().name, course: currentUser().course });
    notify('Los datos de perfil se actualizaron en memoria.');
    render();
  }

  function handlePreferences(form) {
    const values = new FormData(form);
    data.preferences.emailNotifications = values.has('emailNotifications');
    data.preferences.reminders = values.get('reminders');
    notify('Las preferencias se actualizaron solo en esta pestaña.');
  }

  function handlePassword(form) {
    const values = Object.fromEntries(new FormData(form));
    if (values.password !== values.confirmation) return notify('Las contraseñas no coinciden.', 'warn');
    form.reset();
    notify('Cambio de contraseña simulado. No se guardó ninguna contraseña.');
  }

  function handleCreateUser(form) {
    const values = Object.fromEntries(new FormData(form));
    if (data.users.some((user) => user.email.toLowerCase() === values.email.toLowerCase())) {
      return notify('Ese correo ya existe en los datos de ejemplo.', 'warn');
    }
    data.users.push({
      id: nextId('U', data.users), name: values.name.trim(), email: values.email.trim(),
      role: values.role, course: '', status: 'aprobado', banned: false
    });
    notify('Se agregó una cuenta ficticia.');
    render();
  }

  function handleCreateNotebook(form) {
    const values = Object.fromEntries(new FormData(form));
    const code = values.id.trim().toUpperCase();
    if (data.notebooks.some((notebook) => notebook.id === code)) return notify('Ese código ya existe en la muestra.', 'warn');
    data.notebooks.push({ id: code, state: 'disponible', location: values.location, cart: values.cart, battery: 100 });
    notify(`Se agregó ${code} al inventario ficticio.`);
    render();
  }

  function handleRestore(form) {
    const file = new FormData(form).get('file');
    if (!file || file.size > 1024 * 1024) return notify('Elegí un archivo JSON de hasta 1 MB.', 'warn');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const recordKeys = ['notebooks', 'users', 'reservations', 'loans', 'tickets', 'lateReturns', 'returns'];
        const listKeys = ['locations', 'carts'];
        const keys = [...recordKeys, ...listKeys];
        if (!parsed || typeof parsed !== 'object' || keys.some((key) => !Array.isArray(parsed[key]))
          || keys.some((key) => parsed[key].length > 500)
          || recordKeys.some((key) => parsed[key].some((item) => !item || typeof item !== 'object' || Array.isArray(item)))
          || listKeys.some((key) => parsed[key].some((item) => typeof item !== 'string'))) {
          throw new Error('El archivo no tiene el formato esperado.');
        }
        data = { ...createSeed(), ...parsed };
        notify('La copia de ejemplo se cargó solo en memoria.');
        render();
      } catch (error) {
        notify(error instanceof SyntaxError ? 'El archivo no contiene JSON válido.' : error.message, 'warn');
      }
    };
    reader.onerror = () => notify('No se pudo leer el archivo seleccionado.', 'warn');
    reader.readAsText(file);
  }

  function handleSubmit(event) {
    const form = event.target.closest('form[data-form]');
    if (!form) return;
    event.preventDefault();
    ({
      reservation: handleReservation,
      ticket: handleTicket,
      reply: handleReply,
      profile: handleProfile,
      preferences: handlePreferences,
      password: handlePassword,
      user: handleCreateUser,
      notebook: handleCreateNotebook,
      location: (item) => addNamedItem(item, 'locations', 'ubicación'),
      cart: (item) => addNamedItem(item, 'carts', 'carro'),
      restore: handleRestore
    })[form.dataset.form]?.(form);
  }

  function addNamedItem(form, key, label) {
    const name = new FormData(form).get('name').trim();
    if (!name) return;
    if (data[key].some((item) => item.toLowerCase() === name.toLowerCase())) {
      return notify(`Ese ${label} ya está en la muestra.`, 'warn');
    }
    data[key].push(name);
    notify(`Se agregó ${label} de ejemplo.`);
    render();
  }

  function checkoutReservation(id) {
    const reservation = data.reservations.find((item) => item.id === id);
    const available = data.notebooks.filter((item) => item.state === 'disponible');
    if (!reservation || available.length < reservation.count) return notify('No hay suficientes notebooks disponibles para este retiro.', 'warn');
    available.slice(0, reservation.count).forEach((notebook) => {
      notebook.state = 'prestada';
      notebook.location = '—';
      notebook.borrower = reservation.ownerName;
      data.loans.unshift({
        id: nextId('PRE', data.loans), notebook: notebook.id, owner: reservation.owner,
        ownerName: reservation.ownerName, role: reservation.role, course: reservation.course,
        state: 'activo', due: 'Mañana, 08:00'
      });
    });
    reservation.state = 'retirada';
    notify(`Retiro simulado: ${reservation.count} notebook(s) asignada(s).`);
    render();
  }

  function confirmReturn(id) {
    const loan = data.loans.find((item) => item.id === id);
    if (!loan || loan.state === 'devuelto') return;
    loan.state = 'devuelto';
    loan.returned = 'Hoy, 14:35';
    const notebook = data.notebooks.find((item) => item.id === loan.notebook);
    const hasOpenTicket = data.tickets.some((ticket) => ticket.notebook === loan.notebook && ticket.state !== 'resuelto');
    if (notebook) {
      notebook.state = hasOpenTicket ? 'mantenimiento' : 'disponible';
      notebook.location = hasOpenTicket ? 'Taller' : notebook.cart;
      delete notebook.borrower;
    }
    data.returns.unshift({ id: nextId('DEV', data.returns), notebook: loan.notebook, person: loan.ownerName, date: 'Hoy, 14:35', state: 'Confirmada' });
    notify('La devolución quedó confirmada en la simulación.');
    render();
  }

  function exportBackup() {
    const file = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'netmo-demo-backup.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    notify('Se descargó la copia ficticia del estado actual.');
  }

  function resetDemo() {
    data = createSeed();
    role = 'alumno';
    activeView = 'inicio';
    document.documentElement.dataset.theme = 'light';
    rolePicker.value = role;
    notify('La muestra volvió a su estado inicial.');
    render();
  }

  function handleAction(action, id, element) {
    const item = (list) => list.find((entry) => entry.id === id);
    switch (action) {
      case 'go': return setView(id);
      case 'toggle-theme':
        document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        return;
      case 'reset-demo': return resetDemo();
      case 'request-return': {
        const loan = item(data.loans);
        if (loan?.state === 'activo') loan.state = 'devolucion_pendiente';
        notify('La solicitud de devolución se registró en la muestra.');
        return render();
      }
      case 'cancel-reservation': {
        const reservation = item(data.reservations);
        if (reservation && ['pendiente', 'aprobada'].includes(reservation.state)) reservation.state = 'cancelada';
        notify('La reserva se canceló en esta simulación.');
        return render();
      }
      case 'approve-reservation': {
        const reservation = item(data.reservations);
        if (reservation) reservation.state = 'aprobada';
        notify('La reserva quedó aprobada en la muestra.');
        return render();
      }
      case 'delete-user': {
        const user = item(data.users);
        if (!user || user.role === 'admin' || user.status === 'eliminado') {
          return notify('La muestra protege la última cuenta administradora.', 'warn');
        }
        user.name = 'Cuenta anonimizada';
        user.email = '';
        user.status = 'eliminado';
        user.banned = false;
        notify('La cuenta se anonimizó solo en los datos ficticios.');
        return render();
      }
      case 'rename-cart': {
        const input = element.closest('li')?.querySelector('[data-cart-name]');
        const name = input?.value.trim();
        if (!name) return notify('Ingresá un nombre para el carro.', 'warn');
        if (data.carts.some((cart) => cart !== id && cart.toLowerCase() === name.toLowerCase())) {
          return notify('Ya existe un carro con ese nombre.', 'warn');
        }
        data.carts = data.carts.map((cart) => cart === id ? name : cart);
        data.notebooks.forEach((notebook) => { if (notebook.cart === id) notebook.cart = name; });
        notify('El carro y sus equipos se actualizaron en la muestra.');
        return render();
      }
      case 'delete-cart': {
        if (data.notebooks.some((notebook) => notebook.cart === id)) {
          return notify('Mové primero las notebooks de este carro.', 'warn');
        }
        data.carts = data.carts.filter((cart) => cart !== id);
        notify('El carro se quitó de los datos ficticios.');
        return render();
      }
      case 'reject-reservation': {
        const reservation = item(data.reservations);
        if (reservation) reservation.state = 'rechazada';
        notify('La solicitud fue rechazada en esta simulación.');
        return render();
      }
      case 'checkout-reservation': return checkoutReservation(id);
      case 'confirm-return': return confirmReturn(id);
      case 'approve-user': {
        const user = item(data.users);
        if (user) user.status = 'aprobado';
        notify('La cuenta de ejemplo quedó aprobada.');
        return render();
      }
      case 'reject-user': {
        const user = item(data.users);
        if (user) user.status = 'rechazado';
        notify('La solicitud quedó rechazada en la muestra.');
        return render();
      }
      case 'toggle-ban': {
        const user = item(data.users);
        if (user) user.banned = !user.banned;
        notify(user?.banned ? 'Bloqueo de demostración aplicado.' : 'Cuenta de demostración desbloqueada.');
        return render();
      }
      case 'export-backup': return exportBackup();
      default: return;
    }
  }

  function handleChange(event) {
    const target = event.target;
    if (target === rolePicker) {
      role = target.value;
      activeView = 'inicio';
      render();
      return;
    }
    if (target.matches('select[name="kind"]') && target.closest('form[data-form="reservation"]')) {
      const count = target.closest('form').querySelector('[name="count"]');
      count.value = target.value === 'lote' ? '3' : '1';
      count.min = target.value === 'lote' ? '3' : '1';
      return;
    }
    if (target.dataset.filter === 'ticket-state') {
      ticketFilter = target.value;
      return render();
    }
    const id = target.dataset.id;
    switch (target.dataset.action) {
      case 'notebook-state': {
        const notebook = data.notebooks.find((item) => item.id === id);
        if (!notebook) return;
        notebook.state = target.value;
        notebook.location = target.value === 'mantenimiento' ? 'Taller' : target.value === 'prestada' ? '—' : notebook.location;
        notify(`Estado de ${id} actualizado en la muestra.`);
        return render();
      }
      case 'notebook-location': {
        const notebook = data.notebooks.find((item) => item.id === id);
        if (notebook) notebook.location = target.value;
        return;
      }
      case 'notebook-cart': {
        const notebook = data.notebooks.find((item) => item.id === id);
        if (notebook) notebook.cart = target.value;
        return;
      }
      case 'notebook-battery': {
        const notebook = data.notebooks.find((item) => item.id === id);
        const charge = Number(target.value);
        if (!notebook || !Number.isInteger(charge) || charge < 0 || charge > 100) {
          return notify('La carga debe ser un porcentaje entero entre 0 y 100.', 'warn');
        }
        notebook.battery = charge;
        notify(`Carga de ${id} actualizada en la muestra.`);
        return render();
      }
      case 'ticket-state': {
        const ticket = data.tickets.find((item) => item.id === id);
        if (!ticket) return;
        ticket.state = target.value;
        const notebook = data.notebooks.find((item) => item.id === ticket.notebook);
        if (target.value === 'resuelto' && notebook?.state === 'mantenimiento'
          && !data.loans.some((loan) => loan.notebook === ticket.notebook && loan.state !== 'devuelto')) {
          notebook.state = 'disponible';
          notebook.location = notebook.cart;
        }
        notify('El estado del ticket se actualizó en la muestra.');
        return render();
      }
      case 'change-role': {
        const user = data.users.find((item) => item.id === id);
        if (user) user.role = target.value;
        notify('Rol de ejemplo actualizado.');
        return render();
      }
      default: return;
    }
  }

  function handleInput(event) {
    const input = event.target;
    if (input.dataset.filter === 'inventory') inventoryQuery = input.value;
    else if (input.dataset.filter === 'reservations') reservationQuery = input.value;
    else if (input.dataset.filter === 'tickets') ticketQuery = input.value;
    else if (input.dataset.filter === 'users') userQuery = input.value;
    else return;
    const selectionStart = input.selectionStart;
    render();
    const replacement = view.querySelector(`[data-filter="${input.dataset.filter}"]`);
    replacement?.focus();
    replacement?.setSelectionRange(selectionStart, selectionStart);
  }

  document.addEventListener('submit', handleSubmit);
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action], [data-view]');
    if (!target) return;
    if (target.dataset.view) return setView(target.dataset.view);
    handleAction(target.dataset.action, target.dataset.id, target);
  });
  document.addEventListener('change', handleChange);
  document.addEventListener('input', handleInput);
  render();
})();
