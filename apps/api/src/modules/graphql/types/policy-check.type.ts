import { ObjectType, Field, Float } from '@nestjs/graphql';

/** Shape of the `policy.check` event emitted by PolicyService. */
@ObjectType()
export class PolicyCheckEvent {
  @Field()
  userId: string;

  @Field()
  requestId: string;

  @Field()
  status: string;

  @Field()
  allowed: boolean;

  @Field(() => Float)
  riskScore: number;

  @Field()
  auditHash: string;

  @Field({ nullable: true })
  fromAddress?: string;

  @Field({ nullable: true })
  toAddress?: string;

  @Field({ nullable: true })
  amount?: string;

  @Field({ nullable: true })
  asset?: string;

  @Field()
  timestamp: string;
}
