let user = document.getElementById('user')
let parol = document.getElementById('Parol')
let form = document.getElementById('form')

let getuser = localStorage.getItem('user')
let getparol = localStorage.getItem('parol')

form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (user.value === getuser && parol.value === getparol) {
        alert('Siz tizimga kirdingiz')
        window.location.href = '.html'
    }
    else {
        alert('Siz tizimga kira olmaysiz!')
    }
})