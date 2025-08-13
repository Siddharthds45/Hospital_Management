import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from '../entities/patient.entity';

@Injectable()
export class QueueService {
  constructor(@InjectRepository(Patient) private repo: Repository<Patient>) {}

  findAll() {
    return this.repo.find();
  }

  addPatient(dto: any) {
    return this.repo.save(this.repo.create(dto));
  }

  updateStatus(id: number, status: string) {
    return this.repo.update(id, { queueStatus: status });
  }
}
