import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from '../entities/appointment.entity';

@Injectable()
export class AppointmentService {
  constructor(@InjectRepository(Appointment) private repo: Repository<Appointment>) {}

  findAll() {
    return this.repo.find();
  }

  create(data: any) {
    return this.repo.save(this.repo.create(data));
  }

  updateStatus(id: number, status: string) {
    return this.repo.update(id, { status });
  }

  delete(id: number) {
    return this.repo.delete(id);
  }
}
