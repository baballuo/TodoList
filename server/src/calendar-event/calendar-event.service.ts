import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class CalendarEventService {
  constructor(private prisma: PrismaService) {}

  async findAll(start?: string, end?: string) {
    const where: any = {};
    if (start || end) {
      where.start = {};
      if (start) where.start.gte = new Date(start);
      if (end) where.start.lte = new Date(end);
    }
    return this.prisma.calendarEvent.findMany({
      where,
      orderBy: { start: 'asc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.calendarEvent.findUnique({ where: { id } });
  }

  async create(dto: CreateEventDto) {
    return this.prisma.calendarEvent.create({
      data: {
        title: dto.title,
        description: dto.description,
        start: new Date(dto.start),
        end: dto.end ? new Date(dto.end) : null,
        allDay: dto.allDay ?? false,
        color: dto.color,
        status: dto.status ?? 'TODO',
        priority: dto.priority ?? 'MEDIUM',
        location: dto.location,
        repeatRule: dto.repeatRule,
      },
    });
  }

  async update(id: number, dto: UpdateEventDto) {
    const data: any = {};
    if (dto.title !== undefined) data.title = dto.title;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.start !== undefined) data.start = new Date(dto.start);
    if (dto.end !== undefined) data.end = dto.end ? new Date(dto.end) : null;
    if (dto.allDay !== undefined) data.allDay = dto.allDay;
    if (dto.color !== undefined) data.color = dto.color;
    if (dto.status !== undefined) data.status = dto.status;
    if (dto.priority !== undefined) data.priority = dto.priority;
    if (dto.location !== undefined) data.location = dto.location;
    if (dto.repeatRule !== undefined) data.repeatRule = dto.repeatRule;
    return this.prisma.calendarEvent.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.calendarEvent.delete({ where: { id } });
  }
}
