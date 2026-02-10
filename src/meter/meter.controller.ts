import { Controller, Get, Param } from '@nestjs/common';
import { MeterService } from './meter.service';

@Controller('/v1/meter')
export class MeterController {
  constructor(private readonly meterService: MeterService) {}

  @Get(':meterId')
  getCurrent(@Param('meterId') meterId: string) {
    return this.meterService.getCurrentMeter(meterId);
  }
}
