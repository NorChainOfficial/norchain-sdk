import { Module } from '@nestjs/common';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';
import { RpcService } from '@/common/services/rpc.service';
import { CacheService } from '@/common/services/cache.service';

@Module({
  controllers: [StatsController],
  providers: [StatsService, RpcService, CacheService],
  exports: [StatsService],
})
export class StatsModule {}
