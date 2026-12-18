import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NewsletterSubscriber } from './entities/newsletter-subscriber.entity';

@Injectable()
export class NewsletterService {
  constructor(
    @InjectRepository(NewsletterSubscriber)
    private readonly subscribers: Repository<NewsletterSubscriber>,
  ) {}

  /** Stores the address once. Repeat sign-ups are ignored, not reported. */
  async subscribe(email: string): Promise<void> {
    await this.subscribers
      .createQueryBuilder()
      .insert()
      .values({ email })
      .orIgnore()
      .execute();
  }
}
