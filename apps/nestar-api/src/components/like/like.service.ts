import { BadRequestException, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { Like } from '../../libs/dto/like/like';
import { InjectModel } from '@nestjs/mongoose';
import { LikeInput } from '../../libs/dto/like/like.input';
import { T } from '../../libs/types/common';
import { Message } from '../../libs/enums/common.enum';

@Injectable()
export class LikeService {
	constructor(@InjectModel('Like') private readonly likeModule: Model<Like>) {}

	public async toggleLike(input: LikeInput): Promise<number> {
		console.log('EXECUTED!');
		const search: T = {
				memberId: input.memberId,
				likeRefId: input.likeRefId,
			},
			exist = await this.likeModule.findOne(search).exec();
		let modifier = 1;

		if (exist) {
			await this.likeModule.findOneAndDelete(search).exec();
			modifier = -1;
		} else {
			await this.likeModule.create(input); // Like ni likeCollectionga qoshib beradi
			try {
			} catch (err: any) {
				console.log('ERROR, LikeService.model:', err.message);
				throw new BadRequestException(Message.CREATE_FAILED);
			}
		}

		console.log(`- Like modifier ${modifier} -`);
		return modifier;
	}
}
