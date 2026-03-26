let user = document.getElementById('user')
let parol = document.getElementById('Parol')
let form = document.getElementById('form')

form.addEventListener('submit', (e) => {
    e.preventDefault();
    localStorage.setItem('user', user.value)
    localStorage.setItem('parol', parol.value)
    window.location.href = "signin.html"
})