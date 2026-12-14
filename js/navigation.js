/**
 * Navigation Router - IESTP Huanta
 * Controla la transición dinámica entre Inicio, Presentación, Visión Misión Valores,
 * Organización Institucional, Plana Jerárquica, Local y demás vistas.
 */
document.addEventListener('DOMContentLoaded', () => {
  const views = {
    'inicio': document.getElementById('inicioSection'),
    'presentacion': document.getElementById('presentacionSection'),
    'vision-mision-valores': document.getElementById('visionMisionSection'),
    'organizacion-institucional': document.getElementById('organizacionSection'),
    'plana-jerarquica': document.getElementById('planaJerarquicaSection'),
    'plana-docente': document.getElementById('planaDocenteSection'),
    'local': document.getElementById('localSection'),
    'admision-2026': document.getElementById('admision2026Section'),
    'matricula': document.getElementById('matriculaSection'),
    'becas-creditos': document.getElementById('becasCreditosSection'),
    'documentos-de-gestion': document.getElementById('documentosDeGestionSection'),
    'estadisticas': document.getElementById('estadisticasSection'),
    'inversiones-recursos-economicos': document.getElementById('inversionesRecursosEconomicosSection'),
    'libro-de-reclamaciones': document.getElementById('libroReclamacionesSection'),
    'licenciamiento': document.getElementById('licenciamientoSection'),
    'tupa': document.getElementById('tupaSection'),
    'contactanos': document.getElementById('contactanosSection'),
    'biblioteca': document.getElementById('bibliotecaSection'),
    'servicios-complementarios': document.getElementById('serviciosComplementariosSection'),
    'bolsa-laboral': document.getElementById('bolsaLaboralSection'),
    'links-institucionales': document.getElementById('linksInstitucionalesSection'),
    'noticias': document.getElementById('noticiasSection'),
    'diseno-programacion-web': document.getElementById('disenoProgramacionWebSection'),
    'enfermeria-tecnica': document.getElementById('enfermeriaTecnicaSection'),
    'mecatronica-automotriz': document.getElementById('mecatronicaAutomotrizSection'),
    'industrias-alimentos-bebidas': document.getElementById('industriasAlimentosBebidasSection'),
    'produccion-agropecuaria': document.getElementById('produccionAgropecuariaSection')
  };

  const menuNav = document.getElementById('headerMenuNav');
  const mobileToggle = document.getElementById('headerMobileToggle');

  function showView(viewKey) {
    const activeKey = views[viewKey] ? viewKey : 'inicio';

    Object.keys(views).forEach(key => {
      const el = views[key];
      if (el) {
        if (key === activeKey) {
          el.style.display = 'block';
        } else {
          el.style.display = 'none';
        }
      }
    });

    // Disparadores específicos por vista
    if (activeKey === 'presentacion' && typeof window.initPresentacionView === 'function') {
      window.initPresentacionView();
    }
    if (activeKey === 'vision-mision-valores' && typeof window.initVisionMisionTabs === 'function') {
      window.initVisionMisionTabs();
    }
    if (activeKey === 'local' && typeof window.initLocalSlider === 'function') {
      window.initLocalSlider();
    }
    if (activeKey === 'plana-docente' && typeof window.initPlanaDocenteView === 'function') {
      window.initPlanaDocenteView();
    }
    if (activeKey === 'admision-2026' && typeof window.initAdmision2026View === 'function') {
      window.initAdmision2026View();
    }
    if (activeKey === 'matricula' && typeof window.initMatriculaView === 'function') {
      window.initMatriculaView();
    }
    if (activeKey === 'becas-creditos' && typeof window.initBecasCreditosView === 'function') {
      window.initBecasCreditosView();
    }
    if (activeKey === 'diseno-programacion-web' && typeof window.initDisenoProgramacionWebView === 'function') {
      window.initDisenoProgramacionWebView();
    }
    if (activeKey === 'enfermeria-tecnica' && typeof window.initEnfermeriaTecnicaView === 'function') {
      window.initEnfermeriaTecnicaView();
    }
    if (activeKey === 'mecatronica-automotriz' && typeof window.initMecatronicaAutomotrizView === 'function') {
      window.initMecatronicaAutomotrizView();
    }
    if (activeKey === 'industrias-alimentos-bebidas' && typeof window.initIndustriasAlimentosBebidasView === 'function') {
      window.initIndustriasAlimentosBebidasView();
    }
    if (activeKey === 'produccion-agropecuaria' && typeof window.initProduccionAgropecuariaView === 'function') {
      window.initProduccionAgropecuariaView();
    }

    // Cerrar menús desplegables y menú móvil inmediatamente al cambiar de sección
    if (typeof window.closeHeaderDropdowns === 'function') {
      window.closeHeaderDropdowns();
    } else {
      if (menuNav && menuNav.classList.contains('active')) {
        menuNav.classList.remove('active');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    }

    // Scroll suave hacia la parte superior
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Exponer navegación global para transiciones y animaciones
  window.navigateToView = showView;

  function handleHash() {
    const hash = window.location.hash.replace('#', '').trim();
    if (views[hash]) {
      showView(hash);
    } else {
      showView('inicio');
    }
  }

  // Interceptar clics de navegación
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href) return;

    if (href.startsWith('#')) {
      const targetHash = href.replace('#', '').trim();

      if (views[targetHash]) {
        e.preventDefault();
        history.pushState(null, '', '#' + targetHash);
        showView(targetHash);
        return;
      }

      if (
        targetHash === 'inicio' || 
        link.classList.contains('breadcrumb-home-link') ||
        (link.classList.contains('header-brand-logo-link') && (href === '#' || href === '#inicio'))
      ) {
        e.preventDefault();
        history.pushState(null, '', '#inicio');
        showView('inicio');
        return;
      }
    }
  });

  window.addEventListener('hashchange', handleHash);
  window.addEventListener('popstate', handleHash);

  // Inicializar vista al cargar la página
  handleHash();
});
