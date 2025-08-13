import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from '../entities/doctor.entity';

@Injectable()
export class DoctorService {
  constructor(@InjectRepository(Doctor) private repo: Repository<Doctor>) {}

  findAll() {
    return this.repo.find();
  }

  create(data: any) {
    return this.repo.save(this.repo.create(data));
  }

  update(id: number, data: any) {
    return this.repo.update(id, data);
  }

  delete(id: number) {
    return this.repo.delete(id);
  }
}
