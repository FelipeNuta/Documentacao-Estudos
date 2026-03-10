import entradaDados from 'readline-sync';
const nome = entradaDados.question('Digite seu nome: ');
const idade = entradaDados.question('Digite sua idade: ');

console.log('Olá, '+nome+', você tem '+idade+' anos.');