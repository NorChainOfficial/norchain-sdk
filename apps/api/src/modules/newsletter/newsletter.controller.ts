import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '@/common/decorators/public.decorator';
import { SubscribeDto } from './dto/subscribe.dto';
import { NewsletterService } from './newsletter.service';

@ApiTags('Newsletter')
@Controller('newsletter')
export class NewsletterController {
  constructor(private readonly newsletter: NewsletterService) {}

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post('subscribe')
  @HttpCode(202)
  @ApiOperation({ summary: 'Sign up for the newsletter' })
  @ApiResponse({ status: 202, description: 'Address stored' })
  @ApiResponse({ status: 400, description: 'Invalid email address' })
  async subscribe(@Body() dto: SubscribeDto) {
    await this.newsletter.subscribe(dto.email);
    // Same answer for new and known addresses, so the list can't be probed.
    return { subscribed: true };
  }
}
