import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRegistrationDto } from './dto/create-registration.dto';
import { RegistrationType } from '@prisma/client';
import * as ExcelJS from 'exceljs';

@Injectable()
export class RegistrationsService {
  constructor(private prisma: PrismaService) {}

  async register(eventId: string, dto: CreateRegistrationDto) {
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event || !event.isPublished || event.isDeleted) {
      throw new NotFoundException('Event not available');
    }

    if (new Date() > event.registrationDeadline) {
      throw new BadRequestException('Registration deadline has passed');
    }

    if (dto.registrationType !== event.registrationType) {
      throw new BadRequestException('Invalid registration type');
    }

    // TEAM validation
    if (dto.registrationType === RegistrationType.TEAM) {
      if (!dto.teamMembers || dto.teamMembers.length === 0) {
        throw new BadRequestException('Team members required');
      }

      if (
        dto.teamSize < event.minTeamSize! ||
        dto.teamSize > event.maxTeamSize!
      ) {
        throw new BadRequestException('Invalid team size');
      }

      if (dto.teamMembers.length !== dto.teamSize - 1) {
        throw new BadRequestException(
          'Team members count mismatch (leader excluded)',
        );
      }
    }

    // SINGLE validation
    if (dto.registrationType === RegistrationType.SINGLE) {
      if (dto.teamSize !== 1) {
        throw new BadRequestException('Team size must be 1 for single');
      }
    }

    // Create registration
    return this.prisma.registration.create({
      data: {
        eventId,
        registrationType: dto.registrationType,

        name: dto.name,
        email: dto.email,
        phone: dto.phone,

        rollNo: dto.rollNo,
        year: dto.year,
        college: dto.college,

        teamName: dto.teamName,
        teamSize: dto.teamSize,

        paymentReceiptNo: dto.paymentReceiptNo,
        paymentScreenshotUrl: dto.paymentScreenshotUrl,

        teamMembers:
          dto.registrationType === RegistrationType.TEAM
            ? {
                create: dto.teamMembers!.map((m) => ({
                  name: m.name,
                  email: m.email,
                  phone: m.phone,
                  rollNo: m.rollNo,
                  year: m.year,
                  college: m.college,
                })),
              }
            : undefined,
      },
    });
  }

  async listForAdmin(eventId: string) {
    return this.prisma.registration.findMany({
      where: { eventId },
      include: { teamMembers: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async exportExcel(eventId: string): Promise<{ workbook: ExcelJS.Workbook; eventSlug: string }> {
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    const registrations = await this.prisma.registration.findMany({
      where: { eventId },
      include: { teamMembers: true },
      orderBy: { createdAt: 'asc' },
    });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Registrations');

    let maxTeamMembers = 0;
    for (const reg of registrations) {
      if (reg.teamMembers && reg.teamMembers.length > maxTeamMembers) {
        maxTeamMembers = reg.teamMembers.length;
      }
    }

    const columns: Partial<ExcelJS.Column>[] = [
      { header: 'Name', key: 'name', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Roll No', key: 'rollNo', width: 15 },
      { header: 'Year', key: 'year', width: 10 },
      { header: 'College', key: 'college', width: 30 },
      { header: 'Team Name', key: 'teamName', width: 20 },
      { header: 'Team Size', key: 'teamSize', width: 10 },
    ];

    for (let i = 1; i <= maxTeamMembers; i++) {
      columns.push({ header: `Member ${i} Name`, key: `member${i}Name`, width: 25 });
    }

    columns.push(
      { header: 'Payment Status', key: 'paymentStatus', width: 15 },
      { header: 'Receipt No', key: 'receiptNo', width: 20 },
      { header: 'Submitted At', key: 'submittedAt', width: 25 },
    );

    worksheet.columns = columns;

    const rows = registrations.map((reg) => {
      const rowData: Record<string, any> = {
        name: reg.name,
        email: reg.email,
        phone: reg.phone,
        rollNo: reg.rollNo || '',
        year: reg.year || '',
        college: reg.college || '',
        teamName: reg.teamName || '',
        teamSize: reg.teamSize || 1,
        paymentStatus: reg.paymentStatus || '',
        receiptNo: reg.paymentReceiptNo || '',
        submittedAt: reg.createdAt ? new Date(reg.createdAt).toISOString() : '',
      };

      if (reg.teamMembers && reg.teamMembers.length > 0) {
        reg.teamMembers.forEach((member, index) => {
          rowData[`member${index + 1}Name`] = member.name;
        });
      }

      return rowData;
    });

    if (rows.length > 0) {
      worksheet.addRows(rows);
    }

    worksheet.getRow(1).font = { bold: true };

    return { workbook, eventSlug: event.slug };
  }
}
