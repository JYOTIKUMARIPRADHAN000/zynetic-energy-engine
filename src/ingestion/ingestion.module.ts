import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionService } from './ingestion.service';
import { IngestionController } from './ingestion.controller';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { MeterLive } from 'src/entities/meter-live.entity';
import { VehicleLive } from 'src/entities/vehicle-live.entity';


@Module({
  imports: [TypeOrmModule.forFeature([
  MeterReading,
  VehicleReading,
  MeterLive,
  VehicleLive
])],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
