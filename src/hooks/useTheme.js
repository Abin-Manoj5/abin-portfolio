import { useEffect, useState } from "react";

function useTheme() {
const [theme, setTheme] = useState(() => {
return localStorage.getItem("portfolio-theme") || "dark";
});

useEffect(() => {
document.documentElement.setAttribute("data-theme", theme);
localStorage.setItem("portfolio-theme", theme);
}, [theme]);

const toggleTheme = () => {
setTheme((currentTheme) =>
currentTheme === "dark" ? "light" : "dark"
);
};

return { theme, toggleTheme };
}

export default useTheme;