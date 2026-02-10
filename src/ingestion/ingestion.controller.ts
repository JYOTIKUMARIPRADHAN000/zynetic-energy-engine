import { Controller, Post, Body } from '@nestjs/common';
import { IngestionService } from './ingestion.service';

@Controller('v1/ingest')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post('meter')
  async ingestMeter(@Body() body: any) {
    return this.ingestionService.ingestMeter(body);
  }

  @Post('vehicle')
  async ingestVehicle(@Body() body: any) {
  return this.ingestionService.ingestVehicle(body);
  }
}