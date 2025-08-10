import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { QueueService } from './queue.service';
import { Queue } from './queue.entity';

@Controller('queue')
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Post()
  create(@Body() queue: Queue) {
    return this.queueService.create(queue);
  }

  @Get()
  findAll() {
    return this.queueService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.queueService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() update: Partial<Queue>) {
    return this.queueService.update(+id, update);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.queueService.delete(+id);
  }
}
