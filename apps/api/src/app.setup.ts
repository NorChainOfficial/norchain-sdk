import {
  INestApplication,
  NestInterceptor,
  ValidationPipe,
  VERSION_NEUTRAL,
  VersioningType,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import helmet from 'helmet';
import compression from 'compression';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { PaginationInterceptor } from './common/interceptors/pagination.interceptor';
import { RateLimitInterceptor } from './common/interceptors/rate-limit.interceptor';
import { IdempotencyInterceptor } from './common/interceptors/idempotency.interceptor';
import { CacheService } from './common/services/cache.service';
import { PerformanceMonitorInterceptor } from './modules/monitoring/performance-monitor.interceptor';
import { RegionInterceptor } from './common/interceptors/region.interceptor';

/**
 * Applies the prefix, versioning, validation and interceptors.
 * Used by main.ts and by the tests, so both run the same app.
 */
export function configureApp(app: INestApplication): void {
  const configService = app.get(ConfigService);

  // Security
  app.use(helmet());
  app.enableCors({
    origin: configService.get('CORS_ORIGIN', '*'),
    credentials: true,
  });

  // Compression
  app.use(compression());

  // Global prefix
  app.setGlobalPrefix('api');

  // Serves every route under both /api/... and /api/v1/...
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: ['1', VERSION_NEUTRAL],
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global exception filter for consistent error responses
  app.useGlobalFilters(new HttpExceptionFilter());

  // Global interceptors
  const interceptors: NestInterceptor[] = [
    new TransformInterceptor(),
    new LoggingInterceptor(),
    new PaginationInterceptor(),
    new RateLimitInterceptor(),
    new IdempotencyInterceptor(app.get(Reflector), app.get(CacheService)),
  ];

  // Add performance monitor interceptor if available
  try {
    const performanceMonitor = app.get(PerformanceMonitorInterceptor, {
      strict: false,
    });
    if (performanceMonitor) {
      interceptors.push(performanceMonitor);
    }
  } catch {
    // Performance monitor not available, skip
  }

  // Add region interceptor if available
  try {
    const regionInterceptor = app.get(RegionInterceptor, { strict: false });
    if (regionInterceptor) {
      interceptors.push(regionInterceptor);
    }
  } catch {
    // Region interceptor not available, skip
  }

  app.useGlobalInterceptors(...interceptors);
}
