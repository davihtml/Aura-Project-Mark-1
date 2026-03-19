
// inicia na home
window.addEventListener('DOMContentLoaded', () => {
    carregarPagina('home')
})


//alternar paginas
function carregarPagina(pagina){
    const app = document.getElementById('app')

    if(pagina === 'home'){
        app.innerHTML = `
        <section class="home">
            <div class="postar">
                <input type="text" class="inputpost" placeholder="O que você está pensando?">
                <button class="feitobutton">Feito</button>
            </div>
        </section>
        `

        const input = document.querySelector('.inputpost')
        const button = document.querySelector('.feitobutton')

        button.addEventListener('click', feito)

        input.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                feito()
            }
        })
    }

    if(pagina === 'profile'){
        app.innerHTML = `
            <section class='profile'>
                <h1>Seu Perfil</h1>
                <p>Edite seu perfil</p>
                <div>

                </div>
            </section>
        `
    }

    if(pagina === 'config'){
        app.innerHTML = `
            <section>
                <h1>Config</h1>
            </section>
        `
    }
}


// sobre os posts 
let arroba = '@davilzxs'

let nome = 'Davi Araújo'

function feito() {


    //pegando o valor do input
    const input = document.querySelector('.inputpost')
    const post = input.value 

    //pegando a section
    const home = document.querySelector('.home')

    //verifica se o input está vazio kkk
    if(input.value.trim() === ''){
        alert('Digite algo!')
        return
    }
    

    //data e hora
    const agora =  new Date();
    const hora = agora.getHours();
    const minutos = agora.getMinutes();
    const dia = agora.getDate();

    //define nome dos meses
    let meses = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
    ];


    let mesNome = meses[agora.getMonth()];

    //criando div user
    let user = document.createElement('div')
    user.className = 'user'

    //nome
    const nomeUsuario = document.createElement('h3')
    nomeUsuario.className = 'namepost'
    nomeUsuario.innerText = nome

    //username(@)
    let username = document.createElement('p')
    username.className = 'usernamepost'
    username.innerText = arroba 

    //add imagem do user
    let imguser = document.createElement('img')
    imguser.src = 'img/profileicon.png'
    imguser.className = ''

    //div nome e user
    let nameuserdiv = document.createElement('div')
    nameuserdiv.className = 'nameuser'


    
    //criando novo post nessa merda
    const newPost = document.createElement('div')
    newPost.className = 'post'

    //add conteudo do post
    const p = document.createElement('p')
    p.className = 'contentpost'
    p.innerText = post

    //criando data do post
    const time = document.createElement('p')
    time.className = 'horaedatapost'

    //add data do post
    time.innerText = `${dia} de ${mesNome}, ${hora}h${minutos}`

    //adicionando elementos filho
    //colocando nomes na div 
    nameuserdiv.append(nomeUsuario, username)
    user.append(imguser, nameuserdiv)
    newPost.appendChild(user)
    newPost.appendChild(p)
    newPost.appendChild(time)
    home.appendChild(newPost)

    input.value = ''
}


const input = document.querySelector('.inputpost');

input.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        feito();
    }
});
