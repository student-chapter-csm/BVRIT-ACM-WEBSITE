import { Controller, Post, Param, Body, Get, UseGuards, Res } from '@nestjs/common';
import express from 'express';
import { RegistrationsService } from './registrations.service';
import { CreateRegistrationDto } from './dto/create-registration.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('events/:eventId/registrations')
export class RegistrationsController {
  constructor(private service: RegistrationsService) {}

  // Public registration
  @Post()
  register(
    @Param('eventId') eventId: string,
    @Body() dto: CreateRegistrationDto,
  ) {
    return this.service.register(eventId, dto);
  }

  // Admin view
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.FACULTY)
  @Get('admin')
  list(@Param('eventId') eventId: string) {
    return this.service.listForAdmin(eventId);
  }

  // Admin Export
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @Get('export')
  async export(
    @Param('eventId') eventId: string,
    @Res() res: express.Response,
  ) {
    const { workbook, eventSlug } = await this.service.exportExcel(eventId);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="BVRIT_ACM_${eventSlug}_registrations.xlsx"`,
    );

    await workbook.xlsx.write(res);
    res.end();
  }
}
