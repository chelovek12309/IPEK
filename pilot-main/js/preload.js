const theme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (!theme && systemDark);

    if (theme) {
        document.documentElement.classList.add(theme);
  } else {

    if (systemDark) {   
        document.documentElement.classList.add('dark');
    }};
