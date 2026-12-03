(() => {
  // v0.5 hotfix: opening About previously triggered a recursive MutationObserver loop.
  // Render the version directly with a safe class and keep the author identity visible.
  window.openAbout = function() {
    createWindow({
      id: "about",
      title: "About ALJOGABA OS",
      icon: "ⓘ",
      width: 640,
      height: 440,
      html: `
        <div class="about-wrap">
          <span class="system-code">ALJOGABA OS · v0.5</span>
          <h2>Research Workstation</h2>
          <p>Estación de mando para ubicar sistemas, misiones, herramientas, infraestructura, tecnologías y salidas dentro del ecosistema científico.</p>
          <p><strong>Autor y operador:</strong> <a href="https://aljogaba.github.io/" target="_blank" rel="author noopener">Alberto Jorge Galindo Barboza</a>.</p>
          <p><strong>Principio:</strong> la workstation no reemplaza las fuentes canónicas. Indica dónde están, cómo se relacionan y por dónde entrar.</p>
          <div class="telemetry-flow compact-flow">${["SYSTEMS","MISSIONS","TOOLS","INFRA","OUTPUTS"].map((x, i) => `<span><i></i>${x}</span>${i < 4 ? `<b></b>` : ""}`).join("")}</div>
          <p><small>Código: <a href="https://github.com/aljogaba-academico/workstation/blob/main/LICENSE" target="_blank" rel="noopener">MIT</a>. Contenidos originales independientes: <a href="https://github.com/aljogaba-academico/workstation#licencia-y-derechos-de-uso" target="_blank" rel="noopener">derechos y alcance</a>. Accesos detallados en documentación privada.</small></p>
        </div>`
    });
  };
})();
