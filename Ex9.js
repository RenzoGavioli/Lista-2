const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Insira um número referente a um dia da semana: ', (resposta) => {
    let dia = Number(resposta);
    
    switch (dia) {
        case 1:
            dia === 1;
            console.log('Domingo');
            break;
        case 2:
            dia === 2;
            console.log('Segunda-feira');
            break;
        case 3:
            dia === 3;
            console.log('Terça-feira');
            break;
        case 4:
            dia === 4;
            console.log('Quarta-feira');
            break;
        case 5:
            dia === 5;
            console.log('Quinta-feira');
            break;
        case 6:
            dia === 6;
            console.log('Sexta-feira');
            break;
        case 7:
            dia === 7;
            console.log('Sábado');
            break;
        default:
            console.log('Número inválido. Insira um número entre 1 e 7.');
    }
});