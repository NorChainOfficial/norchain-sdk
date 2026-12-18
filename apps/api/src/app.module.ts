import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { ScheduleModule } from '@nestjs/schedule';
import { TerminusModule } from '@nestjs/terminus';
import * as redisStore from 'cache-manager-redis-store';
import { databaseConfig } from './config/database.config';
import { AccountModule } from './modules/account/account.module';
import { TransactionModule } from './modules/transaction/transaction.module';
import { BlockModule } from './modules/block/block.module';
import { TokenModule } from './modules/token/token.module';
import { ContractModule } from './modules/contract/contract.module';
import { StatsModule } from './modules/stats/stats.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { IndexerModule } from './modules/indexer/indexer.module';
import { LedgerModule } from './modules/ledger/ledger.module';
import { MessagingModule } from './modules/messaging/messaging.module';
import { WebSocketModule } from './modules/websocket/websocket.module';
import { SupabaseModule } from './modules/supabase/supabase.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { GasModule } from './modules/gas/gas.module';
import { LogsModule } from './modules/logs/logs.module';
import { ProxyModule } from './modules/proxy/proxy.module';
import { BatchModule } from './modules/batch/batch.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { SwapModule } from './modules/swap/swap.module';
import { OrdersModule } from './modules/orders/orders.module';
import { AIModule } from './modules/ai/ai.module';
import { MonitoringModule } from './modules/monitoring/monitoring.module';
import { BlockchainModule } from './modules/blockchain/blockchain.module';
import { WalletModule } from './modules/wallet/wallet.module';
import { BridgeModule } from './modules/bridge/bridge.module';
import { ComplianceModule } from './modules/compliance/compliance.module';
import { GovernanceModule } from './modules/governance/governance.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { AdminModule } from './modules/admin/admin.module';
import { RPCExtensionsModule } from './modules/rpc/rpc-extensions.module';
import { InsightsModule } from './modules/insights/insights.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';
import { PolicyModule } from './modules/policy/policy.module';
import { StreamingModule } from './modules/streaming/streaming.module';
import { MetadataModule } from './modules/metadata/metadata.module';
import { GraphQLApiModule } from './modules/graphql/graphql.module';
import { UsageModule } from './modules/usage/usage.module';
import { UsageTrackingInterceptor } from './modules/usage/interceptors/usage-tracking.interceptor';
import { TreasuryModule } from './modules/treasury/treasury.module';
import { ExplorerModule } from './modules/explorer/explorer.module';
import { NewsletterModule } from './modules/newsletter/newsletter.module';
import { CommonModule } from './common/common.module';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [
    // Event Emitter for cross-module communication
    EventEmitterModule.forRoot(),
    // Global Common Services
    CommonModule,

    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) =>
        databaseConfig(configService),
      inject: [ConfigService],
    }),

    // Cache (Redis)
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        store: redisStore as any,
        host: configService.get('REDIS_HOST', 'localhost'),
        port: configService.get('REDIS_PORT', 6379),
        password: configService.get('REDIS_PASSWORD'),
        db: configService.get('REDIS_DB', 0),
        ttl: configService.get('CACHE_TTL', 300), // 5 minutes default
      }),
      inject: [ConfigService],
    }),

    // Rate Limiting
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const ttl = Number(configService.get('THROTTLE_TTL', 60)) || 60;
        const limit = Number(configService.get('THROTTLE_LIMIT', 100)) || 100;
        return {
          throttlers: [
            {
              ttl: ttl * 1000, // Convert to milliseconds
              limit: limit,
            },
          ],
        };
      },
      inject: [ConfigService],
    }),

    // Scheduled Tasks
    ScheduleModule.forRoot(),

    // Health Checks
    TerminusModule,

    // Feature Modules
    AuthModule,
    AccountModule,
    TransactionModule,
    BlockModule,
    TokenModule,
    ContractModule,
    StatsModule,
    HealthModule,
    IndexerModule,
    LedgerModule,
    WebSocketModule,
    SupabaseModule,
    NotificationsModule,
    GasModule,
    LogsModule,
    ProxyModule,
    BatchModule,
    AnalyticsModule,
    SwapModule,
    OrdersModule,
    AIModule,
    MonitoringModule,
    BlockchainModule,
    WalletModule,
    BridgeModule,
    ComplianceModule,
    GovernanceModule,
    PaymentsModule,
    AdminModule,
    RPCExtensionsModule,
    InsightsModule,
    WebhooksModule,
    PolicyModule,
    StreamingModule,
    MetadataModule,
    GraphQLApiModule,
    UsageModule,
    MessagingModule,
    TreasuryModule,
    ExplorerModule,
    NewsletterModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: UsageTrackingInterceptor,
    },
  ],
})
export class AppModule {}
