import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { CalendarEventModule } from './calendar-event/calendar-event.module';

@Module({
  imports: [PrismaModule, CalendarEventModule],
})
export class AppModule {}
