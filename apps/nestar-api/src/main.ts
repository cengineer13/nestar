import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ValidationPipe } from '@nestjs/common'
import { LoggingInterceptor } from './libs/interceptor/Logging.interceptor'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)
    app.useGlobalPipes(new ValidationPipe()) //Val Pipe ni global integratsiya qilgan bo'lamiz
    app.useGlobalInterceptors(new LoggingInterceptor())
    await app.listen(process.env.PORT_API ?? 3000)
}
bootstrap()
