import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEthereumAddress,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

class LogRangeDto {
  @ApiPropertyOptional({ description: 'First block. Defaults to the latest.' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  fromBlock?: number;

  @ApiPropertyOptional({ description: 'Last block. Defaults to the latest.' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  toBlock?: number;

  @ApiPropertyOptional({ description: 'Contract that emitted the logs' })
  @IsOptional()
  @IsEthereumAddress()
  address?: string;
}

export class GetLogsDto extends LogRangeDto {
  @ApiPropertyOptional({
    description: 'Up to four topics, in order. Use null to match any value.',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(4)
  topics?: (string | string[] | null)[];
}

export class GetEventLogsDto extends LogRangeDto {
  @ApiProperty({ example: 'Transfer(address,address,uint256)' })
  @IsString()
  @IsNotEmpty()
  event: string;
}
