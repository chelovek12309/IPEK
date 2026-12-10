class SiteFooter extends HTMLElement {
    connectedCallback() {
        const year = new Date().getFullYear();

        this.innerHTML = `
<footer class="py-5 bg-dark text-light">

    <div class="container">

        <div class="row g-4">

            <!-- ЛОГО -->
            <div class="col-12 col-md-4 text-center text-md-start">
                <picture>
                    <source srcset="/img/footer/logofooter.avif" type="image/avif">
                    <source srcset="/img/footer/logofooter.webp" type="image/webp">
                    <img src="/img/footer/logofooter.png" alt="logo" class="mb-3" style="max-width: 80px;">
                </picture>

                <h1 class="h4" style="font-family: Jost-Italic">ИПЭК</h1>

                <p class="text-secondary mb-0" style="font-family: Jost-Variable">
                    Ижевский промышленно-экономический колледж — отличное образование для отличной жизни
                </p>
            </div>

            <!-- СТУДЕНТАМ -->
            <div class="col-12 col-md-4 text-center text-md-start">

                <h2 class="h5 mb-3" style="font-family: Jost-Italic">Студентам</h2>

                <ul class="list-unstyled footer-links" style="font-family: Jost-Variable">
                    <li class="mb-2"><a class="text-decoration-none" href="/schedule.html">Расписание</a></li>
                    <li class="mb-2"><a class="text-decoration-none" href="https://ek.udmr.ru/auth/login-page" target="_blank" rel="noopener">Электронный колледж</a></li>
                    <li class="mb-2"><a class="text-decoration-none" href="https://cloud.pilot-ipek.ru/s/7HDT8FZGBd7J5cs" target="_blank" rel="noopener">Дистанционное обучение</a></li>
                    <li class="mb-2"><a class="text-decoration-none" href="/spravki.html">Справки об обучении</a></li>
                    <li><a class="text-decoration-none" href="https://ciur.ru/ipek/default.aspx" target="_blank" rel="noopener">Ciur ИПЭК</a></li>
                </ul>

            </div>

            <!-- КОНТАКТЫ -->
            <div class="col-12 col-md-4 text-center text-md-start">

                <h2 class="h5 mb-3" style="font-family: Jost-Italic">Контакты</h2>

                <ul class="list-unstyled footer-links" style="font-family: Jost-Variable">
                    <li class="mb-2 text-secondary">426004, г. Ижевск, ул. Ленина, 68</li>
                    <li class="mb-2">
                        <a class="text-decoration-none" href="tel:+73412685204">+7 (3412) 68-52-04</a>
                    </li>
                    <li class="mb-3">
                        <a class="text-decoration-none" href="mailto:ipek1@mail.ru">ipek1@mail.ru</a>
                    </li>
                    <li>
                        <a class="footer-vk" href="https://vk.com/ipek_18_rus" target="_blank" rel="noopener">
                            <img src="/img/footer/vk-logo.svg" alt="VK" width="28">
                        </a>
                    </li>
                </ul>

            </div>

        </div>

        <!-- COPYRIGHT -->
        <div class="text-center mt-4 pt-3 border-top border-secondary">
            <small class="text-secondary">
                © ${year} Ижевский промышленно-экономический колледж
            </small>
        </div>

    </div>

</footer>
        `;
    }
}

customElements.define('site-footer', SiteFooter);
