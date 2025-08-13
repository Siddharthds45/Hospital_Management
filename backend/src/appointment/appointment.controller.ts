import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { AppointmentService } from './appointment.service';

@Controller('appointments')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Get()
  findAll() {
    return this.appointmentService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.appointmentService.create(body);
  }

  @Put(':id/status')
  updateStatus(@Param('id') id: number, @Body('status') status: string) {
    return this.appointmentService.updateStatus(id, status);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.appointmentService.delete(id);
  }
}
