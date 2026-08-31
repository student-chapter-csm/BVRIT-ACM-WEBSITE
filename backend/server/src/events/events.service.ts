import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { RegistrationType } from '@prisma/client';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateEventDto, adminId: string) {
    this.validateEventRules(dto);

    return this.prisma.event.create({
      data: {
        ...dto,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        registrationDeadline: new Date(dto.registrationDeadline),
        createdById: adminId,
      },
    });
  }

  async update(eventId: string, dto: UpdateEventDto) {
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });
    if (!event || event.isDeleted) {
      throw new NotFoundException('Event not found');
    }

    if (event.isPublished && dto.registrationDeadline) {
      if (new Date(dto.registrationDeadline) < new Date()) {
        throw new ForbiddenException('Cannot set past deadline');
      }
    }

    this.validateEventRules({ ...event, ...dto });

    return this.prisma.event.update({
      where: { id: eventId },
      data: {
        ...dto,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        registrationDeadline: dto.registrationDeadline
          ? new Date(dto.registrationDeadline)
          : undefined,
      },
    });
  }

  async publish(eventId: string) {
    return this.prisma.event.update({
      where: { id: eventId },
      data: { isPublished: true },
    });
  }

  async unpublish(eventId: string) {
    return this.prisma.event.update({
      where: { id: eventId },
      data: { isPublished: false },
    });
  }

  async findPublic() {
    return this.prisma.event.findMany({
      where: {
        isPublished: true,
        isDeleted: false,
      },
      orderBy: { startDate: 'asc' },
    });
  }

  async findOnePublic(id: string) {
    const event = await this.prisma.event.findFirst({
      where: {
        id,
        isPublished: true,
        isDeleted: false,
      },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    return event;
  }

  async findAdmin() {
    return this.prisma.event.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
    });
  }

  async softDelete(eventId: string) {
    return this.prisma.event.update({
      where: { id: eventId },
      data: { isDeleted: true },
    });
  }

  private validateEventRules(dto: {
    startDate: string | Date;
    endDate: string | Date;
    registrationDeadline: string | Date;
    registrationType: RegistrationType;
    minTeamSize?: number | null;
    maxTeamSize?: number | null;
  }) {
    const start = new Date(dto.startDate);
    const end = new Date(dto.endDate);
    const deadline = new Date(dto.registrationDeadline);

    if (deadline > start) {
      throw new BadRequestException(
        'Registration deadline must be before start date',
      );
    }

    if (end < start) {
      throw new BadRequestException('End date cannot be before start date');
    }

    if (dto.registrationType === RegistrationType.TEAM) {
      if (!dto.minTeamSize || !dto.maxTeamSize) {
        throw new BadRequestException('Team size limits required');
      }
      if (dto.minTeamSize > dto.maxTeamSize) {
        throw new BadRequestException('Invalid team size range');
      }
    }
  }
}
