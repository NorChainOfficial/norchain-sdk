import { Injectable } from '@nestjs/common';
import { ethers } from 'ethers';
import { RpcService } from '@/common/services/rpc.service';
import { ResponseDto } from '@/common/interfaces/api-response.interface';
import { GetEventLogsDto, GetLogsDto } from './dto/logs.dto';

/** Largest block range one request may cover. */
export const MAX_BLOCK_RANGE = 10_000;

/** Reads event logs from the node. */
@Injectable()
export class LogsService {
  constructor(private readonly rpcService: RpcService) {}

  async getLogs({ fromBlock, toBlock, address, topics }: GetLogsDto) {
    try {
      // The range can only be checked against a number, so look up "latest".
      const from = fromBlock ?? (await this.rpcService.getBlockNumber());
      const to =
        toBlock ??
        (fromBlock === undefined
          ? from
          : await this.rpcService.getBlockNumber());

      if (from > to) {
        return ResponseDto.error('fromBlock must not be after toBlock');
      }
      if (to - from > MAX_BLOCK_RANGE) {
        return ResponseDto.error(
          `Block range must not exceed ${MAX_BLOCK_RANGE} blocks`,
        );
      }

      const logs = await this.rpcService.getLogs({
        fromBlock: from,
        toBlock: to,
        address,
        topics,
      });
      return ResponseDto.success(logs.map((log) => this.format(log)));
    } catch (error) {
      return ResponseDto.error(
        error instanceof Error ? error.message : 'Failed to get logs',
      );
    }
  }

  async getEventLogs({ event, ...range }: GetEventLogsDto) {
    let topic: string;
    try {
      topic = ethers.EventFragment.from(event).topicHash;
    } catch {
      return ResponseDto.error(`Invalid event signature: ${event}`);
    }
    return this.getLogs({ ...range, topics: [topic] });
  }

  private format(log: ethers.Log) {
    return {
      address: log.address,
      topics: [...log.topics],
      data: log.data,
      blockNumber: log.blockNumber,
      blockHash: log.blockHash,
      transactionHash: log.transactionHash,
      transactionIndex: log.transactionIndex,
      logIndex: log.index,
      removed: log.removed,
    };
  }
}
