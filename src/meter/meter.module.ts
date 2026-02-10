import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeterController } from './meter.controller';
import { MeterService } from './meter.service';
import { MeterLive } from 'src/entities/meter-live.entity';
@Module({
  imports: [TypeOrmModule.forFeature([MeterLive])],
  controllers: [MeterController],
  providers: [MeterService],
})
export class MeterModule {}
