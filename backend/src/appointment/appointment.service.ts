import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepo: Repository<Appointment>,
  ) {}

  create(appointment: Appointment) {
    return this.appointmentRepo.save(appointment);
  }

  findAll() {
    return this.appointmentRepo.find();
  }

  findOne(id: number) {
    return this.appointmentRepo.findOneBy({ id });
  }

  update(id: number, update: Partial<Appointment>) {
    return this.appointmentRepo.update(id, update);
  }

  delete(id: number) {
    return this.appointmentRepo.delete(id);
  }
}
