import { join } from 'path';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

/**
 * Database Configuration
 *
 * Supports both Supabase and regular PostgreSQL.
 * If SUPABASE_DB_URL is provided, uses Supabase connection.
 * Otherwise, falls back to regular PostgreSQL connection.
 */
export const databaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  // Check if Supabase is configured
  const supabaseDbUrl = configService.get<string>('SUPABASE_DB_URL');
  const useSupabase = configService.get('USE_SUPABASE') === 'true';

  const nodeEnv = configService.get('NODE_ENV', 'development');
  const isTest = nodeEnv === 'test';
  // Tests start from empty tables. The name check keeps a test run from ever
  // wiping a development database.
  const resetDatabase =
    isTest && configService.get('DB_NAME', '').endsWith('_test');
  const synchronize = nodeEnv === 'development' || resetDatabase;

  // Relative to this file, so it finds .js in dist and .ts under ts-node.
  const entityFiles = [join(__dirname, '..', '**', '*.entity{.ts,.js}')];

  // Use Supabase if configured
  if (useSupabase && supabaseDbUrl) {
    return {
      type: 'postgres',
      url: supabaseDbUrl,
      // Use path-based entity loading to avoid circular dependency issues
      entities: entityFiles,
      autoLoadEntities: false,
      synchronize: nodeEnv === 'development',
      logging: !isTest && nodeEnv === 'development',
      ssl: {
        rejectUnauthorized: false,
      },
      migrations: isTest ? [] : [],
      migrationsRun: false,
      cache: false,
      dropSchema: false,
    };
  }

  // Fall back to regular PostgreSQL
  return {
    type: 'postgres',
    host: configService.get('DB_HOST', 'localhost'),
    port: configService.get('DB_PORT', 5432),
    username: configService.get('DB_USER', 'postgres'),
    password: configService.get('DB_PASSWORD', 'postgres'),
    database: configService.get('DB_NAME', 'norchain_explorer'),
    // Use path-based entity loading to avoid circular dependency issues
    entities: entityFiles,
    autoLoadEntities: false,
    synchronize,
    logging: !isTest && nodeEnv === 'development',
    ssl: configService.get('DB_SSL') ? { rejectUnauthorized: false } : false,
    // Only numbered migrations: the folder also holds data-source.js and runner.js.
    migrations: isTest ? [] : ['dist/migrations/[0-9]*.js'],
    migrationsRun: false,
    cache: false,
    dropSchema: resetDatabase,
  };
};
