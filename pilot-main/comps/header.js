class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `

<header>

    <nav class="navbar navbar-expand-lg navbar-light bg-white">

        <div class="container">

            <!-- Бренд -->
            <a class="navbar-brand d-flex align-items-center gap-3 me-auto" href="/index.html">
                <picture>
                    <source srcset="/img/header/logoheader.avif" type="image/avif">
                    <source srcset="/img/header/logoheader.webp" type="image/webp">
                    <img src="/img/header/logoheader.png" alt="logo" height="60">
                </picture>

                <div class="d-flex flex-column">
                    <h1 class="h5 mb-0">ИПЭК</h1>
                    <small class="text-wrap">Ижевский промышленно-экономический колледж</small>
                </div>
            </a>

            <!-- Кнопка меню (только мобилка) -->
            <button class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#mainNavbar"
                aria-controls="mainNavbar"
                aria-expanded="false"
                aria-label="Переключить меню">
                <span class="navbar-toggler-icon"></span>
            </button>

            <!-- Меню -->
            <div class="collapse navbar-collapse" id="mainNavbar">

                <ul class="navbar-nav ms-auto align-items-center">

                    <li class="nav-item">
                        <a class="nav-link" href="/index.html">Главная</a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="/postupi.html">Абитуриенту</a>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Студентам
                        </a>
                        <ul class="dropdown-menu dropdown-menu-lg-end">
                            <li><a class="dropdown-item" href="/rasp/?">Расписание</a></li>
                            <li><a class="dropdown-item" href="https://files.pilot-ipek.ru/docs/%D0%9E%D0%BB%D0%B8%D0%BC%D0%BF%D0%B8%D0%B0%D0%B4%D1%8B/">Олимпиады и чемпионаты</a></li>
                            <li><a class="dropdown-item" href="https://edu-18.gosuslugi.ru/" target="_blank" rel="noopener">ТОР "Моя школа"</a></li>
                            <li><a class="dropdown-item" href="https://cloud.pilot-ipek.ru/s/7HDT8FZGBd7J5cs" target="_blank" rel="noopener">Дистанционное обучение</a></li>
                            <li><a class="dropdown-item" href="/spravki.html">Справки об обучении</a></li>
                        </ul>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Преподавателям
                        </a>
                        <ul class="dropdown-menu dropdown-menu-lg-end">
                            <li><a class="dropdown-item" href="/rasp/?m=teacher">Расписание</a></li>
                            <li><a class="dropdown-item" href="https://edu-18.gosuslugi.ru/" target="_blank" rel="noopener">ТОР "Моя школа"</a></li>
                        </ul>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="/contacts.html">Контакты</a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="https://ciur.ru/ipek" target="_blank" rel="noopener">Ciur</a>
                    </li>

                </ul>
            </div>

        </div>
    </nav>

</header>

        `;

        this.markActiveLink();

        const nav = this.querySelector('.navbar');
        const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Подсвечивает пункт меню текущей страницы
    markActiveLink() {
        let path = window.location.pathname;
        if (path === '/' || path === '') path = '/index.html';

        this.querySelectorAll('a.nav-link, a.dropdown-item').forEach(link => {
            if (link.getAttribute('href') !== path) return;

            link.classList.add('active');
            link.setAttribute('aria-current', 'page');

            const dropdown = link.closest('.dropdown');
            if (dropdown) {
                dropdown.querySelector('.dropdown-toggle').classList.add('active');
            }
        });
    }
}

customElements.define('site-header', SiteHeader);
