import { ethers } from 'ethers';
import { LogsService, MAX_BLOCK_RANGE } from './logs.service';

describe('LogsService', () => {
  const rpc = { getLogs: jest.fn(), getBlockNumber: jest.fn() };
  const service = new LogsService(rpc as any);

  beforeEach(() => {
    jest.resetAllMocks();
    rpc.getLogs.mockResolvedValue([]);
    rpc.getBlockNumber.mockResolvedValue(500);
  });

  it('returns formatted logs', async () => {
    rpc.getLogs.mockResolvedValue([
      { address: '0x1', topics: ['0xa'], data: '0x', blockNumber: 7, index: 3 },
    ]);
    const response = await service.getLogs({ fromBlock: 1, toBlock: 10 });
    expect(response.status).toBe('1');
    expect(response.result).toEqual([
      expect.objectContaining({ blockNumber: 7, logIndex: 3, topics: ['0xa'] }),
    ]);
  });

  it('reads only the latest block when no range is given', async () => {
    await service.getLogs({});
    expect(rpc.getLogs).toHaveBeenCalledWith(
      expect.objectContaining({ fromBlock: 500, toBlock: 500 }),
    );
  });

  it('refuses a reversed or too large range without asking the node', async () => {
    const reversed = await service.getLogs({ fromBlock: 10, toBlock: 1 });
    const large = await service.getLogs({
      fromBlock: 0,
      toBlock: MAX_BLOCK_RANGE + 1,
    });
    expect([reversed.status, large.status]).toEqual(['0', '0']);
    expect(rpc.getLogs).not.toHaveBeenCalled();
  });

  it('filters on the hash of the event signature', async () => {
    const event = 'Transfer(address,address,uint256)';
    await service.getEventLogs({ event, fromBlock: 1, toBlock: 2 });
    expect(rpc.getLogs).toHaveBeenCalledWith(
      expect.objectContaining({ topics: [ethers.id(event)] }),
    );
  });

  it('reports an invalid signature and node errors', async () => {
    expect((await service.getEventLogs({ event: '???' })).status).toBe('0');
    rpc.getLogs.mockRejectedValue(new Error('node down'));
    expect(await service.getLogs({})).toEqual(
      expect.objectContaining({ status: '0', message: 'node down' }),
    );
  });
});
