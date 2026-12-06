const THEMES = {
  plain: {
    "--bg-color-accent": "#9594c0",
    "--border-color-accent": "#564295",
  },
  mint: {
    "--bg-color-accent": "#64d0b8",
    "--border-color-accent": "#3b7961",
  },
  strawberry: {
    "--bg-color-accent": "#f890a8",
    "--border-color-accent": "#8b506d",
  },
  banana: {
    "--bg-color-accent": "#ffe420",
    "--border-color-accent": "#EC9B5F",
  },
  peanut: {
    "--bg-color-accent": "#d98d3d",
    "--border-color-accent": "#784141",
  },
};

const setTheme = theme => {
  const rootStyle = document.querySelector(":root").style;
  Object
      .entries(THEMES[theme])
      .forEach((binding) => rootStyle.setProperty(...binding));
  localStorage.setItem("theme", theme);
}

window.onload = () => {
  const storedTheme = localStorage.getItem("theme") ?? "plain";
  setTheme(storedTheme);
  document
    .querySelectorAll("#theme-picker input")
    .forEach(input => {
    input.checked = input.value === storedTheme;
    input.onchange = (e) => {
      setTheme(e.target.value);
    }
  });
};
