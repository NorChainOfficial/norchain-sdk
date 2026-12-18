import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Public } from '@/common/decorators/public.decorator';
import { GetEventLogsDto, GetLogsDto } from './dto/logs.dto';
import { LogsService } from './logs.service';

@ApiTags('Logs')
@Controller('logs')
export class LogsController {
  constructor(private readonly logsService: LogsService) {}

  @Public()
  @Post('getlogs')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get event logs matching a filter' })
  @ApiResponse({ status: 200, description: 'Logs matching the filter' })
  getLogs(@Body() dto: GetLogsDto) {
    return this.logsService.getLogs(dto);
  }

  @Public()
  @Get('geteventlogs')
  @ApiOperation({ summary: 'Get event logs for one event signature' })
  @ApiResponse({ status: 200, description: 'Logs for the event' })
  getEventLogs(@Query() dto: GetEventLogsDto) {
    return this.logsService.getEventLogs(dto);
  }
}
