import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '@prisma/client';

interface RequestWithUser {
  user: {
    adminId: string;
    role: Role;
  };
}

@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) {}

  // Public
  @Get()
  getPublicEvents() {
    return this.eventsService.findPublic();
  }

  @Get(':id')
  getPublicEvent(@Param('id') id: string) {
    return this.eventsService.findOnePublic(id);
  }

  // Admin
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @Get('admin')
  getAdminEvents() {
    return this.eventsService.findAdmin();
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @Post()
  create(@Body() dto: CreateEventDto, @Request() req: RequestWithUser) {
    return this.eventsService.create(dto, req.user.adminId);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEventDto) {
    return this.eventsService.update(id, dto);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id/publish')
  publish(@Param('id') id: string) {
    return this.eventsService.publish(id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id/unpublish')
  unpublish(@Param('id') id: string) {
    return this.eventsService.unpublish(id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @Patch(':id/delete')
  softDelete(@Param('id') id: string) {
    return this.eventsService.softDelete(id);
  }
}
