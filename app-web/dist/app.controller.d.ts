import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): object;
    getContato(): object;
    postContato(body: any): object;
    getSobre(): object;
    getlogin(): object;
}
