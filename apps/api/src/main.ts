import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';
import { WinstonLogger } from './common/logger/winston.logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new WinstonLogger(),
  });

  const configService = app.get(ConfigService);

  configureApp(app);

  // Swagger documentation
  const swaggerConfig = new DocumentBuilder()
    .setTitle('NorChain Unified API')
    .setDescription(
      'Production-ready REST API for NorChain ecosystem - Explorer, Wallet, Exchange, and all services',
    )
    .setVersion('2.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addApiKey(
      {
        type: 'apiKey',
        name: 'X-API-Key',
        in: 'header',
        description: 'API Key for authentication',
      },
      'api-key',
    )
    .addTag('Account', 'Account and address operations')
    .addTag('Transaction', 'Transaction operations')
    .addTag('Block', 'Block operations')
    .addTag('Token', 'Token operations')
    .addTag('Contract', 'Contract operations')
    .addTag('Stats', 'Network statistics')
    .addTag('Auth', 'Authentication endpoints')
    .addTag('Health', 'Health check endpoints')
    .addTag('Wallet', 'Wallet management endpoints')
    .addTag('Bridge', 'Cross-chain bridge operations')
    .addTag('Compliance', 'Compliance and regulatory endpoints')
    .addTag('Governance', 'On-chain governance endpoints')
    .addTag(
      'Payments',
      'Payment invoices, POS sessions, and merchant settlements',
    )
    .addTag(
      'Admin',
      'System administration endpoints (validators, params, audit)',
    )
    .addTag('RPC Extensions', 'NorChain-specific RPC extensions (nor_*)')
    .addTag('Finality', 'Finality status endpoints')
    .addTag('Validators', 'Validator set endpoints')
    .addTag('Insights', 'Analytics and insights endpoints')
    .addTag('Webhooks', 'Webhook subscription and delivery management')
    .addTag('Policy', 'Policy gateway and compliance checks')
    .addTag(
      'Streaming',
      'Server-Sent Events (SSE) for real-time event streaming',
    )
    .addTag('Metadata', 'Self-service token/contract metadata management')
    .addTag('Analytics', 'Advanced analytics and metrics')
    .addTag('Monitoring', 'Performance and system health monitoring')
    .addTag('GraphQL', 'GraphQL API endpoints')
    .addTag('Ledger', 'Double-entry accounting and journal entries')
    .addTag('Messaging', 'End-to-end encrypted messaging')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api-docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = configService.get('PORT', 3000);
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api-docs`);
}

bootstrap();
