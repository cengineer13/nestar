import { Controller, Get, Logger } from '@nestjs/common';
import { BatchService } from './batch.service';
import { Cron, Interval, Timeout } from '@nestjs/schedule';

@Controller()
export class BatchController {
	private logger: Logger = new Logger('BatchController');

	constructor(private readonly batchService: BatchService) {}
	/* 
	@Interval(1000)
	handleInterval() {
		this.logger.debug('INTERVAL TEST');
	}

	*/

	@Timeout(1000)
	handleTimeout() {
		this.logger.debug('BATCH SERVER READY');
	}

	@Cron('00 00 * * * * *', { name: 'CRON_TEST' })
	public cronTest() {
		this.logger['context'] = 'CRON_TEST';
		this.logger.debug('EXECUTED');
	}
	@Get()
	getHello(): string {
		return this.batchService.getHello();
	}
}
