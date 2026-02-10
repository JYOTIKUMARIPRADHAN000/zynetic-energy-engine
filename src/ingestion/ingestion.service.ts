import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { MeterLive } from '../entities/meter-live.entity';
import { VehicleLive } from '../entities/vehicle-live.entity';



@Injectable()
export class IngestionService {
 constructor(
  @InjectRepository(MeterReading)
  private meterRepo: Repository<MeterReading>,

  @InjectRepository(VehicleReading)
  private vehicleRepo: Repository<VehicleReading>,

  @InjectRepository(MeterLive)
  private meterLiveRepo: Repository<MeterLive>,

  @InjectRepository(VehicleLive)
  private vehicleLiveRepo: Repository<VehicleLive>,
) {}



 async ingestMeter(data: Partial<MeterReading>) {

  const reading = this.meterRepo.create({
    meterId: data.meterId,
    kwhConsumedAc: data.kwhConsumedAc,
    voltage: data.voltage,
    timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
  });

  await this.meterRepo.save(reading);

  // UPSERT live status
  await this.meterLiveRepo.save({
    meterId: data.meterId,
    kwhConsumedAc: data.kwhConsumedAc,
    voltage: data.voltage,
    timestamp: reading.timestamp,
  });

  return reading;
}



  async ingestVehicle(data: Partial<VehicleReading>) {

  const reading = this.vehicleRepo.create({
    vehicleId: data.vehicleId,
    soc: data.soc,
    kwhDeliveredDc: data.kwhDeliveredDc,
    batteryTemp: data.batteryTemp,
    timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
  });

  await this.vehicleRepo.save(reading);

  // UPSERT live status
  await this.vehicleLiveRepo.save({
    vehicleId: data.vehicleId,
    soc: data.soc,
    kwhDeliveredDc: data.kwhDeliveredDc,
    batteryTemp: data.batteryTemp,
    timestamp: reading.timestamp,
  });

  return reading;
}



}

