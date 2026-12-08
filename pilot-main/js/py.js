function toggleContent(link, id) {
	const content = document.getElementById(id);
        if (content.style.display === "grid") {
        	content.style.display = "none";
                link.classList.remove("active");
        } else {
        	content.style.display = "grid";
                link.classList.add("active");
        }};
let inIframe = false;
    try {
      inIframe = window.self !== window.top;
    } catch (e) {
      inIframe = true; 
    }

    if (inIframe) {
      document.getElementById('back-link').style.display = 'none';
    }
const switcher = document.getElementById('themeSwitch');
switcher.addEventListener('click', () => {
const body = document.body;

if (body.classList.contains('light')) {
	body.className = 'dark';
        localStorage.setItem('theme', 'dark');
        } else {
        body.className = 'light';
        localStorage.setItem('theme', 'light');
}
});


