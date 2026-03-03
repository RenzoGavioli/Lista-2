const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('O cardapio é: n°1: Pizza,  n°2: Hamburguer,  n°3: Cachorro quente', (resposta) => { 
    let pedido = Number(resposta);

    switch (pedido){
        case 1:
            Number === 1;
            console.log('Você pediu uma pizza, ficou 40 reais');
            break;
        case 2:
            Number === 2;
            console.log('Você pediu um hamburguer, ficou 20 reais');
            break;
        case 3:
            Number === 3;
            console.log('Você pediu um cachorro quente, ficou 10 reais');
            break;
        default:
            console.log('Número inválido, escolha um número entre 1 e 3');
    }
    rl.close();
});