
const key = "95691747ed9d175e2958c0529348364b"; // Chave da API do OpenWeatherMap

function dadosNaTela(dados){
    console.log(dados);  // Exibe os dados no console para depuração
   document.querySelector(".sub-titulo").innerHTML ="Tempo em " + dados.name

   document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C";  // Arredonda a temperatura para o inteiro mais próximo

   document.querySelector(".text-previsao").innerHTML = dados.weather[0].description  // Exibe a descrição do tempo

   document.querySelector(".umidade").innerHTML =dados.main.humidity + "%";  // Exibe a umidade

   document.querySelector(".img-previsao").scr = `http://openweathermap.org/img/wn/${dados.weather[0].icon}.png`
}

async function buscarCidade(cidade){
   const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`).then( resposta => resposta.json())  //$ converte para js

    dadosNaTela(dados);  // Chama a função para exibir os dados na tela
}

// Função para buscar a previsão do tempo
function cliqueiNoBotao() {
    const cidade = document.querySelector(".input-cidade").value;  // Seleciona o input da cidade
    
    buscarCidade(cidade);  // Chama a função para buscar a previsão do tempo

}

