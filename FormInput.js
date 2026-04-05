    const form = document.getElementById("form")
    const User = document.getElementById("User")
    const close_Form = document.getElementById("close_Form")
    const Login = document.getElementById("Login")
    const Sing_Up = document.getElementById('Sing_Up');
    const loginForm = document.getElementById("loginForm")
    const registerForm = document.getElementById("registerForm")

    const showRegister = document.getElementById("showRegister")
    const showLogin = document.getElementById("showLogin")

    User.addEventListener("click", () => {
    form.classList.remove("hidden")
    })

    close_Form.addEventListener("click", () => {
    form.classList.add("hidden")
    })

    Login.addEventListener("click", function(e){

    e.preventDefault() // تمنع submit

    form.classList.add("hidden")

 Swal.fire({
  title: "Connexion réussie",
  html: `
    <div style="text-align:center">
      <img src="https://cdn-icons-png.flaticon.com/512/845/845646.png" width="70">
      <p style="margin-top:10px">Bienvenue dans votre espace 👋</p>
    </div>
  `,
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,

  background: "#1f2937",
  backdrop: "rgba(0,0,0,0.6)",
  color: "#ffffff",

  showClass: {
    popup: "animate__animated animate__zoomIn"
  },
  hideClass: {
    popup: "animate__animated animate__fadeOutDown"
  }
});

    })
    Sing_Up.addEventListener("click", function(e){

    e.preventDefault() // تمنع submit

    form.classList.add("hidden")

      Swal.fire({
  icon: "success",
  title: "Connexion réussie",
  text: "Bienvenue ! Vous êtes connecté avec succès.",
  confirmButtonText: "Continuer",
  confirmButtonColor: "#6366f1",
  background: "#314356",
  color: "#ffffff",
  timer: 4000,
  timerProgressBar: true,
  showClass: {
    popup: "animate__animated animate__fadeInDown"
  },
  hideClass: {
    popup: "animate__animated animate__fadeOutUp"
  }
});

    })
    showRegister.addEventListener("click", () => {
    loginForm.classList.add("hidden")
    registerForm.classList.remove("hidden")
    })

    showLogin.addEventListener("click", () => {
    registerForm.classList.add("hidden")
    loginForm.classList.remove("hidden")
    })