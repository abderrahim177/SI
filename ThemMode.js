const themeBtn = document.getElementById("theme_toggle")
    themeBtn.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark")
        if(document.documentElement.classList.contains("dark")){
        themeBtn.textContent = "☀️"
        localStorage.setItem("theme","dark")
        }else{
        themeBtn.textContent = "🌙"
        localStorage.setItem("theme","light")
        }
        })
        const savedTheme = localStorage.getItem("theme")
        if(savedTheme === "dark"){
        document.documentElement.classList.add("dark")
        themeBtn.textContent = "☀️"
        }