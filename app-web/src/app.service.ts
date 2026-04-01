import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getPessoas(){
    return [
      {nome: 'Diogo', email: 'diogo.amaral@estudante.ifro.edu.br'},
      {nome: 'Jhoyan', email: 'Jhoyan@estudante.ifro.edu.br'},
      {nome: 'Guilherme', email: 'Guilherme@estudante.ifro.edu.br'},
      {nome: 'Welliton', email: 'Welliton@estudante.ifro.edu.br'},
      {nome: 'Rafael', email: 'rafael@estudante.ifro.edu.br'}
    ]
  }
}
