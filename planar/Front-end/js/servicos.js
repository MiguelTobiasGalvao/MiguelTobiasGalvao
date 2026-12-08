document.addEventListener('DOMContentLoaded', () => {
 
    /* =====================================================
       MENU MOBILE (HAMBÚRGUER)
       ===================================================== */
    const btnMenu = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
 
    if (btnMenu && menu) {
        function alternarMenu(abrir) {
            menu.classList.toggle('aberto', abrir);
            btnMenu.setAttribute('aria-expanded', String(abrir));
            btnMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
        }
 
        btnMenu.addEventListener('click', () => {
            alternarMenu(!menu.classList.contains('aberto'));
        });
 
        // Fecha ao clicar em um link
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => alternarMenu(false));
        });
 
        // Fecha com Esc
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('aberto')) {
                alternarMenu(false);
                btnMenu.focus();
            }
        });
    }
 
    /* =====================================================
       CARROSSÉIS
       ===================================================== */
    const carrosseis = document.querySelectorAll('.carrossel');
 
    carrosseis.forEach(carrossel => {
        const container = carrossel.querySelector('.carrossel-container');
        const slides = carrossel.querySelectorAll('.slide');
        const btnAnterior = carrossel.querySelector('.carrossel-btn.anterior');
        const btnProximo = carrossel.querySelector('.carrossel-btn.proximo');
        const indicadores = carrossel.querySelectorAll('.indicador');
 
        let indiceAtual = 0;
 
        // Com apenas 1 slide, não há o que navegar
        if (slides.length <= 1) {
            btnAnterior?.remove();
            btnProximo?.remove();
            carrossel.querySelector('.indicadores')?.remove();
            return;
        }
 
        // Mostra o slide pedido (com loop circular)
        function mostrarSlide(index) {
            indiceAtual = (index + slides.length) % slides.length;
 
            slides.forEach((slide, i) => {
                slide.classList.toggle('ativo', i === indiceAtual);
            });
 
            indicadores.forEach((ind, i) => {
                ind.classList.toggle('ativo', i === indiceAtual);
                if (i === indiceAtual) {
                    ind.setAttribute('aria-current', 'true');
                } else {
                    ind.removeAttribute('aria-current');
                }
            });
        }
 
        // Setas
        btnProximo?.addEventListener('click', () => mostrarSlide(indiceAtual + 1));
        btnAnterior?.addEventListener('click', () => mostrarSlide(indiceAtual - 1));
 
        // Indicadores
        indicadores.forEach((indicador, i) => {
            indicador.addEventListener('click', () => mostrarSlide(i));
        });
 
        // Teclado (← →) quando o carrossel tem foco
        carrossel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                mostrarSlide(indiceAtual + 1);
            }
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                mostrarSlide(indiceAtual - 1);
            }
        });
 
        // Swipe no celular
        let inicioX = 0;
        let inicioY = 0;
 
        container.addEventListener('touchstart', (e) => {
            inicioX = e.changedTouches[0].clientX;
            inicioY = e.changedTouches[0].clientY;
        }, { passive: true });
 
        container.addEventListener('touchend', (e) => {
            const dx = e.changedTouches[0].clientX - inicioX;
            const dy = e.changedTouches[0].clientY - inicioY;
 
            // Só conta se o gesto for mais horizontal que vertical
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
                mostrarSlide(dx < 0 ? indiceAtual + 1 : indiceAtual - 1);
            }
        }, { passive: true });
    });
});