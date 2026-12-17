import type { Metadata } from 'next';
import Code from '@/components/Code';
import PageIntro from '@/components/PageIntro';
import { MarkPair } from '@/components/Marks';
import { links, network } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Developers',
  description: 'Connect to NorChain, deploy a contract, and call the Unified API.',
};

const hardhat = `// hardhat.config.ts
export default {
  solidity: '0.8.24',
  networks: {
    norchain: {
      url: '${network.publicRpcUrl}',
      accounts: [process.env.PRIVATE_KEY!],
    },
  },
};`;

const curl = `curl "${network.apiUrl}/account/balance?address=0xYourAddress"`;

const local = `git clone ${links.repo}.git
cd norchain-sdk
npm install

docker compose -f docker-compose.dev.yml up -d postgres redis
npm run dev --workspace=nor-explorer`;

const endpoints = [
  ['GET /blocks/latest', 'The newest block'],
  ['GET /blocks/{height}', 'One block'],
  ['GET /transactions/{hash}', 'One transaction'],
  ['GET /account/balance?address=', 'Balance in wei'],
  ['GET /tokens/{address}', 'Token details'],
  ['GET /contracts/{address}/abi', 'ABI of a verified contract'],
  ['GET /gas/gasoracle', 'Current gas prices'],
];

export default function DevelopersPage() {
  return (
    <>
      <PageIntro
        title="Deploy what you already have"
        art={<MarkPair from="Ethereum" to="NorChain" label="Same contracts" />}
      >
        NorChain speaks Ethereum JSON-RPC. Change the address in your config and keep the rest of your setup.
      </PageIntro>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Add the network</h2>
            <dl className="facts">
              <div>
                <dt>RPC</dt>
                <dd>
                  <code>{network.publicRpcUrl}</code>
                </dd>
              </div>
              <div>
                <dt>Chain ID</dt>
                <dd>
                  <code>{network.chainId}</code>
                </dd>
              </div>
              <div>
                <dt>Currency</dt>
                <dd>
                  {network.symbol}, {network.decimals} decimals
                </dd>
              </div>
            </dl>
          </div>
          <Code title="Deploy with Hardhat">{hardhat}</Code>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Call the API</h2>
          <p className="lead">
            Public read endpoints need no key. The API serves its own reference at <code>/api-docs</code>.
          </p>
          <Code title="Read a balance">{curl}</Code>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Endpoint</th>
                  <th scope="col">Returns</th>
                </tr>
              </thead>
              <tbody>
                {endpoints.map(([path, text]) => (
                  <tr key={path}>
                    <td>
                      <code>{path}</code>
                    </td>
                    <td>{text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Run it on your machine</h2>
            <p>
              The apps and the API are in one repository. There is also a TypeScript SDK in <code>packages/sdk</code>.
              It isn’t on npm yet, so build it from source.
            </p>
            <p>
              <a href={links.docs}>Documentation</a>
              <br />
              <a href={links.issues}>Report a problem</a>
            </p>
          </div>
          <Code title="Local setup">{local}</Code>
        </div>
      </section>
    </>
  );
}
