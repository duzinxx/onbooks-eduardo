(function () {
        const KEY = 'theme'; // light | dark | system
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        function apply(theme) {
          const actual = (theme === 'system' || !theme) ? (mediaQuery.matches ? 'dark' : 'light') : theme;
          document.documentElement.setAttribute('data-theme', actual);
        }

        function save(theme) {
          try { localStorage.setItem(KEY, theme); } catch (e) {}
        }

        function readSaved() {
          try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; }
        }

        // Roda após DOM pronto para garantir que os radios existam
        function initAfterDom() {
          const radios = document.querySelectorAll('input[name="theme"]');

          // aplica tema salvo (ou system) na inicialização
          const saved = readSaved();
          apply(saved);

          // marca radio correspondente se existir
          const r = document.querySelector('input[name="theme"][value="' + saved + '"]');
          if (r) r.checked = true;

          radios.forEach(radio => {
            radio.addEventListener('change', (ev) => {
              if (!ev.target.checked) return;
              const val = ev.target.value;
              save(val);
              apply(val);
            });
          });

          // atualiza quando outra aba muda a preferência
          window.addEventListener('storage', (ev) => {
            if (ev.key === KEY) {
              const newVal = ev.newValue || 'system';
              apply(newVal);
              const sel = document.querySelector('input[name="theme"][value="' + newVal + '"]');
              if (sel) sel.checked = true;
            }
          });

          // atualiza quando preferência do sistema muda (se usuário escolheu 'system')
          const onMediaChange = () => {
            if (readSaved() === 'system') apply('system');
          };
          if (typeof mediaQuery.addEventListener === 'function') {
            mediaQuery.addEventListener('change', onMediaChange);
          } else if (typeof mediaQuery.addListener === 'function') {
            mediaQuery.addListener(onMediaChange);
          }
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initAfterDom);
        } else {
          initAfterDom();
        }
      })();


  /* Campo de validação do formulario */
  
