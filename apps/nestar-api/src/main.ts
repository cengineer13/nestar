import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './libs/interceptor/Logging.interceptor';
import { graphqlUploadExpress } from 'graphql-upload';
import * as express from 'express';
import { WsAdapter } from '@nestjs/platform-ws';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.useGlobalPipes(new ValidationPipe()); //Val Pipe ni global integratsiya qilgan bo'lamiz
	app.useGlobalInterceptors(new LoggingInterceptor());
	app.enableCors({ origin: true, credentials: true });
	app.use('/uploads', express.static('./uploads'));
	app.use(graphqlUploadExpress({ maxFieldSize: 15000000, maxFiles: 10 }));

	// NestJS ga websocket ni WSkutubxonasi orqali boshqarishni integratsiya qilish
	// WsAdapter(app) bolgani uchun HTTP bilan bitta portda ishlaydi
	app.useWebSocketAdapter(new WsAdapter(app));
	await app.listen(process.env.PORT_API ?? 3000);
}
bootstrap();
