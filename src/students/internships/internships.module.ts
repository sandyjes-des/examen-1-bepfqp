import { Module } from '@nestjs/common';

import { InternshipsController } from './internchips.controller';
import { InternshipsService } from './internships.service';

@Module({
    controllers: [InternshipsController],
    providers: [InternshipsService],
})
export class InternshipsModule {}
