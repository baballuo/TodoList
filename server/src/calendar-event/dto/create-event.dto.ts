export class CreateEventDto {
  title: string;
  description?: string;
  start: string;
  end?: string;
  allDay?: boolean;
  color?: string;
  status?: string;
  priority?: string;
  location?: string;
  repeatRule?: string;
}
