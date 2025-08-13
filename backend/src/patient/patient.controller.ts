import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { PatientService } from './patient.service';

@Controller('patients')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Get()
  findAll() {
    return this.patientService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.patientService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.patientService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.patientService.delete(id);
  }
}
