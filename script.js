// Objeto contendo as informações dos biomas
const dadosBiomas = {
    amazonia: {
        titulo: "A Maior Floresta Tropical do Mundo",
        descricao: "A Amazônia abriga uma em cada dez espécies conhecidas na Terra. Ela desempenha um papel crucial na regulação do clima global e contém a maior bacia hidrográfica do planeta."
    },
    cerrado: {
        titulo: "A Savana Mais Rica do Planeta",
        descricao: "O Cerrado é o segundo maior bioma do Brasil. Ele é considerado o 'berço das águas' por abrigar as nascentes das principais bacias hidrográficas do país, apresentando uma enorme variedade de plantas nativas."
    },
    oceanos: {
        titulo: "O Pulmão do Mundo",
        descricao: "Os oceanos cobrem mais de 70% da superfície terrestre e geram a maior parte do oxigênio que respiramos, graças aos fitoplânctons. Eles abrigam recifes de corais, que dão suporte a 25% de toda a vida marinha."
    }
};

// Seleção dos elementos do DOM
const botoes = document.querySelectorAll('.btn-bioma');
const infoBox = document.getElementById('info-bioma');

// Adiciona o evento de clique para cada botão
botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const biomaSelecionado = botao.getAttribute('data-bioma');
        const dados = dadosBiomas[biomaSelecionado];

        if (dados) {
            // Atualiza o conteúdo da caixa de informação com uma transição suave simples
            infoBox.innerHTML = `
                <h3 style="color: #2c3e50; margin-bottom: 8px;">${dados.titulo}</h3>
                <p>${dados.descricao}</p>
            `;
        }
    });
});
