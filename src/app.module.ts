import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionModule } from './ingestion/ingestion.module';
import { MeterReading } from './entities/meter-reading.entity';
import { VehicleReading } from './entities/vehicle-reading.entity';
import { MeterLive } from './entities/meter-live.entity';
import { VehicleLive } from './entities/vehicle-live.entity';
import { MeterModule } from './meter/meter.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'zynetic',
      password: 'zynetic',
      database: 'energy',
      entities: [MeterReading,VehicleReading,MeterLive,VehicleLive,],
      synchronize: true,
    }),
    IngestionModule,
    MeterModule,
  ],
})
export class AppModule {}
