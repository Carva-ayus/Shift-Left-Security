/* ============================================================
   MAIN.JS — Shift Left Security Blog · Interactividad
   ============================================================ */

// ── LABORATORIO INTERACTIVO ─────────────────────────────── 
document.addEventListener('DOMContentLoaded', function() {
  const studentInput = document.getElementById('student-input');
  const queryBtn = document.getElementById('query-btn');
  const resetBtn = document.getElementById('reset-btn');
  const sqlOutput = document.getElementById('sql-output');
  const resultContainer = document.getElementById('result-container');

  // Base de datos simulada
  const database = {
    1: { estudiante: 1, materia: 'Matemáticas', nota: 8.5, profesor: 'Dr. García' },
    2: { estudiante: 2, materia: 'Programación', nota: 9.0, profesor: 'Ing. López' },
    3: { estudiante: 3, materia: 'Redes', nota: 7.5, profesor: 'Ing. Rodríguez' },
    4: { estudiante: 4, materia: 'Base de Datos', nota: 8.0, profesor: 'Dra. Martínez' }
  };

  if (!queryBtn) return; // Si no estamos en laboratorio.html

  queryBtn.addEventListener('click', executeQuery);
  resetBtn.addEventListener('click', resetLab);
  
  if (studentInput) {
    studentInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') executeQuery();
    });
  }

  function executeQuery() {
    const input = studentInput.value.trim();
    
    if (!input) {
      resultContainer.innerHTML = '<p style="color: var(--text-tertiary);">Por favor ingresa un valor</p>';
      return;
    }

    // Construir la consulta (concatenación VULNERABLE)
    const query = `SELECT * FROM notas WHERE estudiante=${input}`;
    sqlOutput.textContent = query;

    // Simular SQL execution y mostrar resultados
    let resultado = '';

    // Caso 1: Número normal
    if (/^\d+$/.test(input)) {
      const id = parseInt(input);
      if (database[id]) {
        resultado = `
          <div style="color: var(--text-secondary);">
            <strong>✓ Consulta ejecutada exitosamente</strong>
            <table style="width: 100%; margin-top: 1rem; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 0.5rem;"><strong>Estudiante</strong></td>
                <td style="padding: 0.5rem;">${database[id].estudiante}</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 0.5rem;"><strong>Materia</strong></td>
                <td style="padding: 0.5rem;">${database[id].materia}</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 0.5rem;"><strong>Nota</strong></td>
                <td style="padding: 0.5rem;">${database[id].nota}</td>
              </tr>
              <tr>
                <td style="padding: 0.5rem;"><strong>Profesor</strong></td>
                <td style="padding: 0.5rem;">${database[id].profesor}</td>
              </tr>
            </table>
          </div>
        `;
      } else {
        resultado = '<p style="color: var(--text-secondary);">No se encontraron resultados</p>';
      }
    }
    // Caso 2: SQL Injection - OR 1=1
    else if (input.toLowerCase().includes('or 1=1')) {
      resultado = `
        <div style="background-color: var(--accent-light); padding: 1rem; border-radius: 6px; border-left: 4px solid var(--danger);">
          <strong style="color: var(--danger);">⚠️ SQL INJECTION DETECTADA</strong>
          <p style="color: var(--text-secondary); margin-top: 0.5rem;">
            La condición "OR 1=1" siempre es verdadera. El query devuelve TODOS los registros:
          </p>
          <table style="width: 100%; margin-top: 1rem; border-collapse: collapse;">
            <tr style="background-color: var(--bg-secondary); border-bottom: 1px solid var(--border);">
              <td style="padding: 0.5rem;"><strong>Est.</strong></td>
              <td style="padding: 0.5rem;"><strong>Materia</strong></td>
              <td style="padding: 0.5rem;"><strong>Nota</strong></td>
              <td style="padding: 0.5rem;"><strong>Profesor</strong></td>
            </tr>
      `;
      for (const [key, data] of Object.entries(database)) {
        resultado += `
          <tr style="border-bottom: 1px solid var(--border);">
            <td style="padding: 0.5rem;">${data.estudiante}</td>
            <td style="padding: 0.5rem;">${data.materia}</td>
            <td style="padding: 0.5rem; color: var(--danger); font-weight: bold;">${data.nota}</td>
            <td style="padding: 0.5rem;">${data.profesor}</td>
          </tr>
        `;
      }
      resultado += '</table></div>';
    }
    // Caso 3: SQL Injection - UNION
    else if (input.toLowerCase().includes('union')) {
      resultado = `
        <div style="background-color: var(--accent-light); padding: 1rem; border-radius: 6px; border-left: 4px solid var(--danger);">
          <strong style="color: var(--danger);">⚠️ SQL INJECTION CON UNION</strong>
          <p style="color: var(--text-secondary); margin-top: 0.5rem;">
            Se está intentando combinar resultados de múltiples tablas. 
            Esto permitiría extraer datos de tablas administrativas o usuarios.
          </p>
          <p style="color: var(--danger); margin-top: 1rem; font-family: monospace;">
            Simulación: Se extraerían credenciales de tabla 'users' o 'administradores'
          </p>
        </div>
      `;
    }
    // Caso 4: SQL Injection - DROP
    else if (input.toLowerCase().includes('drop')) {
      resultado = `
        <div style="background-color: var(--accent-light); padding: 1rem; border-radius: 6px; border-left: 4px solid var(--danger);">
          <strong style="color: var(--danger);">🚨 ATAQUE DESTRUCTIVO DETECTADO</strong>
          <p style="color: var(--text-secondary); margin-top: 0.5rem;">
            El atacante intenta ELIMINAR la tabla completa. En un sistema real, 
            esto resultaría en pérdida total de datos.
          </p>
          <p style="color: var(--danger); margin-top: 1rem;">
            Estado: [BLOQUEADO EN ESTE SIMULADOR - Pero sería exitoso en código vulnerable]
          </p>
        </div>
      `;
    }
    // Otros casos
    else {
      resultado = `
        <div style="background-color: #f0f0f0; padding: 1rem; border-radius: 6px;">
          <p style="color: var(--text-secondary);">
            Entrada procesada: <code style="background-color: var(--bg-tertiary); padding: 0.3rem 0.6rem;">${input}</code>
          </p>
          <p style="color: var(--text-tertiary); margin-top: 0.5rem; font-size: 0.9rem;">
            Nota: Si contiene caracteres especiales, podría ser una inyección SQL.
          </p>
        </div>
      `;
    }

    resultContainer.innerHTML = resultado;
  }

  function resetLab() {
    studentInput.value = '1';
    sqlOutput.textContent = 'SELECT * FROM notas WHERE estudiante=1';
    resultContainer.innerHTML = '<p style="color: var(--text-tertiary);">Ingresa un ID y haz clic en "Ejecutar Consulta"</p>';
  }
});

// ── NAVEGACIÓN ACTIVA ───────────────────────────────────– 
document.addEventListener('DOMContentLoaded', function() {
  const currentPage = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-menu a');

  navLinks.forEach(link => {
    // Obtener el href del link
    const href = link.getAttribute('href');
    
    // Comparar con la página actual
    if (currentPage.includes(href) || 
        (href === 'index.html' && currentPage.endsWith('/')) ||
        (href === 'index.html' && !currentPage.includes('concepto') && 
         !currentPage.includes('problema') && 
         !currentPage.includes('laboratorio') && 
         !currentPage.includes('analisis'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// ── SMOOTH SCROLL (MEJORADO) ─────────────────────────────– 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#top') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ── COPY CODE BLOCKS (OPCIONAL) ──────────────────────────–
document.querySelectorAll('.code-block').forEach(block => {
  const wrapper = document.createElement('div');
  wrapper.style.position = 'relative';
  block.parentNode.insertBefore(wrapper, block);
  wrapper.appendChild(block);

  const copyBtn = document.createElement('button');
  copyBtn.textContent = 'Copiar';
  copyBtn.style.cssText = `
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: var(--accent);
    color: white;
    border: none;
    padding: 0.4rem 0.8rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.85rem;
    opacity: 0;
    transition: opacity 0.2s;
    z-index: 10;
  `;

  wrapper.style.position = 'relative';
  wrapper.appendChild(copyBtn);

  wrapper.addEventListener('mouseenter', () => {
    copyBtn.style.opacity = '1';
  });

  wrapper.addEventListener('mouseleave', () => {
    copyBtn.style.opacity = '0';
  });

  copyBtn.addEventListener('click', () => {
    const text = block.textContent;
    navigator.clipboard.writeText(text).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = '✓ Copiado';
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 2000);
    });
  });
});

console.log('✓ Blog Shift Left Security cargado correctamente');
