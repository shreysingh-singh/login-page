const formOpenbtn = document.querySelector("#form_open"),
  home = document.querySelector(".home"),
  email = document.querySelector(".email");
  password = document.querySelector(".password")
  formContainer = document.querySelector(".form_container"),
  formCloser = document.querySelector(".form_closer"),
  formSignUp = document.querySelector(".signup_form"),
  formLogin = document.querySelector(".login_form"),
  loginBtn = document.querySelector(".login-btn"),
  signUpBtn = document.querySelector("#signup"),
  login = document.querySelector("#login"),
  pwhide = document.querySelector(".pw_hide");


formOpenbtn.addEventListener('click', () => home.classList.add('show'));
formCloser.addEventListener('click', () => home.classList.remove('show'));


signUpBtn.addEventListener("click", (e) => {
    e.preventDefault();
    formSignUp.classList.remove("hide");
    formLogin.classList.add("hide");
});
login.addEventListener("click", (e) => {
    e.preventDefault();
    formSignUp.classList.add("hide");
    formLogin.classList.remove("hide");
});

loginBtn.addEventListener("click", () => {
        alert("Login Succesful")
    }
);
