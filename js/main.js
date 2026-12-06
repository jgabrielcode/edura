const FORM = document.querySelector(".formulario")
const NOME = document.querySelector("#nome");
const SOBRENOME = document.querySelector("#sobrenome");
const EMAIL = document.querySelector("#email");
const CELULAR = document.querySelector("#celular");
const SENHA = document.querySelector("#senha");
const CONF_SENHA = document.querySelector("#confirma")
const BTN_CADASTRO = FORM.querySelector(".btn-primary");
const MESSAGE = document.querySelector("#msg-error")
const list = document.querySelectorAll(".bars span")


//Validador da Forca da senha
const passStrength = (senha) => {

        list.forEach((barra) => {
            barra.classList.remove("on");
            barra.classList.add("off");
        });

        let points = 0
        let temNumero = false;
        let temSym = false;
        let temUpper = false;
        let temLower = false;

        const numeros = "1234567890";
        const sym = "[!@#$%&*?]"
        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        const lower = "abcdefghijklmnopqrstuvwxyz"
        // 123@f

        for(caracteres of senha){
            if(numeros.includes(caracteres)){temNumero = true}
            if(sym.includes(caracteres)){temSym = true}
            if(upper.includes(caracteres)){temUpper = true}
            if(lower.includes(caracteres)){temLower = true}

        }

            if(temNumero){points++}
            if(temSym){points++}
            if(temUpper){points++}
            if(temLower){points++}


        //Loop que altera a class do bars conforme os dados sao confirmados
        for(let i = 0; i < points; i++){
        
            list[i].classList.add("on")
            list[i].classList.remove("off")
        }
}
//Validador da senha e confirmacao de senha
const validarSenhas = (senha,confSenha) => {

    if(senha.length < 8){
        MESSAGE.style.color = "#e8351e";
        MESSAGE.innerHTML = " Senha deve ter no minimo 8 caracteres"
        return false
    }

    if (senha !== confSenha){
        MESSAGE.style.color = "#e8351e";
        MESSAGE.innerHTML = " Dados inválidos. As senhas precisam ser iguais"
        return false
    }

        MESSAGE.style.color = "#5be81e";
        MESSAGE.innerHTML = " Tudo certo!"
        return true
    
}
//validador numero de telefone
const validarTelefone = (numero) => {

    const regexTelefone = /^[1-9]{2}9?[0-9]{4}[0-9]{4}$/; 

    const apenasNumeros = numero.replace(/\D/g, "");

    if(!regexTelefone.test(apenasNumeros)){
        MESSAGE.style.color = "#e8351e";
        MESSAGE.innerHTML = " Telefone inválido. Digite DDD + número";
        return false;
    }

        MESSAGE.style.color = "#5be81e";
        MESSAGE.innerHTML = " Tudo certo!"
        return true;
}

//Observador campo senha
SENHA.addEventListener("input", () =>{
    passStrength(SENHA.value)
})
//Observador campo de confirmacao de senha
CONF_SENHA.addEventListener("input", () => {
    validarSenhas(SENHA.value,CONF_SENHA.value)
})
//Observador campo de telefone
CELULAR.addEventListener("input", ()=>{
    validarTelefone(CELULAR.value)
})

//Campo de envio do form
// Texto original do botão, guardado uma vez para poder restaurar
const TEXTO_BOTAO_CADASTRO = BTN_CADASTRO.textContent;

const restaurarBotao = (botao, textoOriginal) => {
    botao.disabled = false;
    botao.classList.remove("loading", "erro");
    botao.textContent = textoOriginal;
};

const mostrarErroBotao = (botao, textoOriginal) => {
    botao.classList.remove("loading");
    botao.classList.add("erro");
    botao.textContent = "Não foi possível cadastrar/logar";
    setTimeout(() => restaurarBotao(botao, textoOriginal), 2000);
};

// Campo de envio do form
FORM.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (validarSenhas(SENHA.value, CONF_SENHA.value) == false) {
        alert("Formulario invalido revise os campos");
        return;
    }

    if (validarTelefone(CELULAR.value) == false) {
        alert("Formulario invalido revise os campos");
        return;
    }

    // Estado "cadastrando": trava o botão (evita clique duplo)
    BTN_CADASTRO.disabled = true;
    BTN_CADASTRO.classList.add("loading");
    BTN_CADASTRO.textContent = "Cadastrando...";

    const dados = new FormData(FORM);

    try {
        const resposta = await fetch("./database/salvar.php", {
            method: "POST",
            body: dados
        });
        const resultado = await resposta.json();

        if (resultado.ok) {
            BTN_CADASTRO.classList.remove("loading");
            BTN_CADASTRO.classList.add("sucesso");
            BTN_CADASTRO.textContent = "Cadastrado!";
            setTimeout(() => {
                window.location.href = "./home.html";
            }, 1200);
        } else {
            mostrarErroBotao(BTN_CADASTRO, TEXTO_BOTAO_CADASTRO);
        }
    } catch (erro) {
        mostrarErroBotao(BTN_CADASTRO, TEXTO_BOTAO_CADASTRO);
    }
});

const btn_eyes = document.querySelectorAll(".eye");


const iconeOlhoAberto = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
const iconeOlhoFechado = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l22 22M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;


btn_eyes.forEach((btn) => {
    btn.addEventListener('click', () => {
        
        const input_relacionado = btn.previousElementSibling;

        if (input_relacionado.type === "password") {
            input_relacionado.type = "text";
            btn.innerHTML = iconeOlhoFechado;
            btn.setAttribute("aria-label", "Esconder senha");
        } else {
            input_relacionado.type = "password";
            btn.innerHTML = iconeOlhoAberto;
            btn.setAttribute("aria-label", "Mostrar senha");
        }
    });
});

const VIEW_CADASTRO = document.querySelector("#view-cadastro");
const VIEW_LOGIN = document.querySelector("#view-login");

const aplicarHash = () => {
    const login = location.hash === "#entrar";
    VIEW_LOGIN.hidden = !login;
    VIEW_CADASTRO.hidden = login;
};

window.addEventListener("hashchange", () => {
    aplicarHash();
    const primeiro = location.hash === "#entrar" ? "#login-email" : "#nome";
    document.querySelector(primeiro).focus();
});
aplicarHash();


const FORM_LOGIN = document.querySelector("#form-login");
const BTN_LOGIN = FORM_LOGIN.querySelector(".btn-primary");
const TEXTO_BOTAO_LOGIN = BTN_LOGIN.textContent;

FORM_LOGIN.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dados = new FormData(FORM_LOGIN);
    try {
        const resposta = await fetch("./database/login.php", {
            method: "POST",
            body: dados
        });
        const resultado = await resposta.json();

        if (resultado.ok) {
            BTN_LOGIN.classList.remove("loading");
            BTN_LOGIN.classList.add("sucesso");
            BTN_LOGIN.textContent = "Login feito com sucesso!";
            setTimeout(() => {
                window.location.href = "./home.html";
            }, 1200);
        } else {
            mostrarErroBotao(BTN_LOGIN, TEXTO_BOTAO_LOGIN);
        }
    } catch (erro) {
        mostrarErroBotao(BTN_LOGIN, TEXTO_BOTAO_LOGIN);
    }
});
