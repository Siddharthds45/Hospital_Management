import { Controller, Get, Post, Put, Param, Body } from '@nestjs/common';
import { QueueService } from './queue.service';

@Controller('queue')
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Get()
  listQueue() {
    return this.queueService.findAll();
  }

  @Post()
  addPatient(@Body() dto: any) {
    return this.queueService.addPatient({
      name: dto.name,
      contact: dto.contact,
      queueStatus: 'waiting',
    });
  }
  

  @Put(':id/status')
  updateStatus(@Param('id') id: number, @Body('status') status: string) {
    return this.queueService.updateStatus(id, status);
  }
  
}
