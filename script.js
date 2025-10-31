// Chama a API da AwesomeAPI
fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL")
  .then(resposta => resposta.json())
  .then(dados => {
    console.log(dados);

    // A API retorna um objeto com a chave "USDBRL"
    let dolar = dados.USDBRL;

    // Atualiza os elementos do HTML
    document.getElementById("valorAtual").innerText = "R$ " + parseFloat(dolar.bid).toFixed(2);
    document.getElementById("valorMax").innerText = "R$ " + parseFloat(dolar.high).toFixed(2);
    document.getElementById("valorMin").innerText = "R$ " + parseFloat(dolar.low).toFixed(2);
  })
  .catch(erro => {
    console.error("Erro ao buscar cotação:", erro);
  });
