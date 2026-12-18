import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { SubscribeDto } from './dto/subscribe.dto';
import { NewsletterController } from './newsletter.controller';
import { NewsletterService } from './newsletter.service';

describe('Newsletter', () => {
  it('inserts the address and ignores duplicates', async () => {
    const query = {
      insert: jest.fn().mockReturnThis(),
      values: jest.fn().mockReturnThis(),
      orIgnore: jest.fn().mockReturnThis(),
      execute: jest.fn().mockResolvedValue(undefined),
    };
    const service = new NewsletterService({
      createQueryBuilder: () => query,
    } as any);

    const result = await new NewsletterController(service).subscribe({
      email: 'ada@example.com',
    });

    expect(query.values).toHaveBeenCalledWith({ email: 'ada@example.com' });
    expect(query.orIgnore).toHaveBeenCalled();
    expect(result).toEqual({ subscribed: true });
  });

  it('normalises the address and rejects invalid ones', async () => {
    const valid = plainToInstance(SubscribeDto, { email: ' Ada@Example.com ' });
    expect(await validate(valid)).toHaveLength(0);
    expect(valid.email).toBe('ada@example.com');

    const invalid = plainToInstance(SubscribeDto, { email: 'not-an-email' });
    expect(await validate(invalid)).toHaveLength(1);
  });
});
