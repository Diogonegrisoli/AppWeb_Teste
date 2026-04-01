import { Body, Controller, Get, Post, Render } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('inicial')
  getHello(): object {
     return { 
      titulo: 'AppWeb com NestJs',
      horaAgora: new Date(),
      listaPessoas: this.appService.getPessoas()
    }
  }


  @Get('/contato')
  @Render('contato')
  getContato(): object{
    return {};
  }

  @Post('/contato')
  @Render('contato')
  postContato(@Body() body: any): object{
    return{
      nome: body.nome,
      email: body.email,
      mensagem: body.mensagem,
      enviado: true,
    };
  }


  @Get('sobre')
  @Render('_sobre')
  getSobre(): object {
    return {
      titulo: "Seção de informações App Web."
    }
  }

  @Get('login')
  @Render('autenticacao/login')
  getlogin(): object {
    return {
      layout:false
    }
  }
}
