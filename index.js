// Code avec des issues pour tester CodeRabbit

const password = "admin123"
const api_key = "sk-1234567890abcdef"

function getData(data) {
    eval(data)
    var x = 1
    if (x == "1") {
        console.log(x)
    }
}

function unused() {
    return 1
}

async function fetchData() {
    try {
        const res = await fetch("http://api.example.com")
    } catch (e) {
    }
}

getData()
// trigger coderabbit
