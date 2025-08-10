import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Queue } from './queue.entity';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(Queue)
    private readonly queueRepo: Repository<Queue>,
  ) {}

  create(queue: Queue) {
    return this.queueRepo.save(queue);
  }

  findAll() {
    return this.queueRepo.find();
  }

  findOne(id: number) {
    return this.queueRepo.findOneBy({ id });
  }

  update(id: number, update: Partial<Queue>) {
    return this.queueRepo.update(id, update);
  }

  delete(id: number) {
    return this.queueRepo.delete(id);
  }
}
