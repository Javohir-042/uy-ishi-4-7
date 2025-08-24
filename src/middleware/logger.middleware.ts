import { Injectable, NestMiddleware } from "@nestjs/common";


@Injectable()                                               // Middleware ishlatish uchun injectable yozilishi shart
export class LoggerMiddleware implements NestMiddleware {
    use(req:any, res:any, next:(error?: any) => void) {
        next();
    }
}