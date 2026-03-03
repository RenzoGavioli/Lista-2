const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Coloque o valor do seu saldo: ', (resposta) => {
    let saldo = Number(resposta);
    if (saldo > 0){
        console.log('Seus saldo é positivo');
    }else {
        console.log('Seu saldo é negativo');

     }
    });
