// banco de dados dos personagens
const heróis = {
    Peter: {
        nome:"Peter Parker",
        frase:"Com grandes poderes vêm grandes responsabilidades.",
        corBg: "bg-secondary"
    },
    Miles:{
        nome: "Miles Morales",
        frase: "Qualquer um pode usar a mascára. Você podeusar a máscara.",
        corBg: "bg-warning"
    },
    Gwen:{
        nome: "Gwen Stacy",
        frase: "Eu sou a Mulher-Aranha. E eu sou incrivelmente boa nisso.",
        corBg: "bg-info"
    }
}

// selecionado os elementos HTML
const painel = document.getElementById('painel-herói');
const nomeHerói = document.getElementById('nome-herói');
const fraseHerói= document.getElementById('frase-herói');
const botões = document.querySelectorAll('.btn-seleção');

// adicionando evento de clique nos botões 
botões.forEach(botão => {
    botão.addEventListener('click', () => {
        // pega o 'data-herói' de cada botão (ID)
        const heróiChave = botão.getAttribute('data-herói');
        const dados = heróis[heróiChave];
        // atualizar os textos da tela
        nomeHerói.textContent = dados.nome;
        fraseHerói.textContent = dados.frase;

        // atualizar as cores do painel
        painel.className = `card text-center p-4 border-0 shadow text-dark ${dados.corBg}`;

        // ajustar cor do texto do Peter
        if (heróiChave === 'Peter') {
            painel.classList.remove('text-dark');
            painel.classList.add('text-white');
        }
    });    
});

