import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MeterLive } from 'src/entities/meter-live.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MeterService {
  constructor(
    @InjectRepository(MeterLive)
    private meterLiveRepo: Repository<MeterLive>,
  ) {}

  async getCurrentMeter(meterId: string) {
    const meter = await this.meterLiveRepo.findOne({
      where: { meterId },
    });

    if (!meter) {
      throw new NotFoundException('Meter not found');
    }

    return meter;
  }
}
