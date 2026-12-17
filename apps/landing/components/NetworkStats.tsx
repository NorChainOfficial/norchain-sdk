"use client";

import { useEffect, useState } from "react";

type Stat = {
  label: string;
  value: string;
  subtext: string;
  highlight: boolean;
  isStatus?: boolean;
  icon: string;
};

const ICONS = {
  block: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547A8.014 8.014 0 004 21h4.722a8.014 8.014 0 00.962-3.428L10 16.5l.316 1.072A8.014 8.014 0 0011.278 21H16a8.014 8.014 0 00-.244-5.572z",
  uptime: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  response: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  developers: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  calls: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  status: "M13 10V3L4 14h7v7l9-11h-7z",
};

// Only real values are shown. Anything the API/RPC does not return stays null and is hidden.
type LiveStats = {
  latestBlock: number | null;
  apiUptime: number | null;
  responseTime: number | null;
  activeDevelopers: number | null;
  dailyRequests: number | null;
};

const EMPTY: LiveStats = {
  latestBlock: null,
  apiUptime: null,
  responseTime: null,
  activeDevelopers: null,
  dailyRequests: null,
};

const num = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

export default function NetworkStats() {
  const [live, setLive] = useState<LiveStats>(EMPTY);
  // null = still checking, true = we got real data, false = no source answered
  const [online, setOnline] = useState<boolean | null>(null);

  useEffect(() => {
    const updateStats = async () => {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;

      if (API_URL) {
        try {
          const statsResponse = await fetch(`${API_URL}/stats`, { signal: AbortSignal.timeout(5000) });
          if (statsResponse.ok) {
            const statsData = await statsResponse.json();
            const stats = statsData.result || statsData.data || statsData;
            setLive({
              latestBlock: num(stats.latestBlock),
              apiUptime: num(stats.apiUptime),
              responseTime: num(stats.responseTime),
              activeDevelopers: num(stats.activeDevelopers),
              dailyRequests: num(stats.dailyRequests),
            });
            setOnline(true);
            return;
          }
        } catch {
          // fall through to RPC
        }
      }

      try {
        const response = await fetch("https://rpc.norchain.org", {
          signal: AbortSignal.timeout(5000),
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            jsonrpc: "2.0",
            method: "eth_blockNumber",
            params: [],
            id: 1,
          }),
        });
        const data = await response.json();
        const blockHeight = parseInt(data.result, 16);
        if (!Number.isFinite(blockHeight)) throw new Error("Invalid block number");
        // The RPC only tells us the block height; everything else stays unknown.
        setLive({ ...EMPTY, latestBlock: blockHeight });
        setOnline(true);
      } catch {
        setLive(EMPTY);
        setOnline(false);
      }
    };

    updateStats();
    const interval = setInterval(updateStats, 3000);
    return () => clearInterval(interval);
  }, []);

  const candidates: (Stat | null)[] = [
    live.latestBlock !== null
      ? { label: "Current Block", value: live.latestBlock.toLocaleString(), subtext: "Latest block on NorChain", highlight: false, icon: ICONS.block }
      : null,
    live.apiUptime !== null
      ? { label: "API Uptime", value: `${live.apiUptime.toFixed(2)}%`, subtext: "Reported by the NorChain API", highlight: true, icon: ICONS.uptime }
      : null,
    live.responseTime !== null
      ? { label: "Response Time", value: `${Math.round(live.responseTime)}ms`, subtext: "Average API response", highlight: false, icon: ICONS.response }
      : null,
    live.activeDevelopers !== null
      ? { label: "Active Developers", value: live.activeDevelopers.toLocaleString(), subtext: "Building on NorChain", highlight: false, icon: ICONS.developers }
      : null,
    live.dailyRequests !== null
      ? { label: "Daily API Calls", value: `${(live.dailyRequests / 1000000).toFixed(1)}M`, subtext: "Requests processed", highlight: false, icon: ICONS.calls }
      : null,
    {
      label: "Network Status",
      value: online === null ? "Checking…" : online ? "Online" : "Unavailable",
      subtext: online === false ? "Live data could not be loaded right now" : "Live data from the network",
      highlight: false,
      isStatus: online === true,
      icon: ICONS.status,
    },
  ];
  const stats = candidates.filter((s): s is Stat => s !== null);

  return (
    <section id="network-stats" className="py-20 bg-gradient-to-b from-black via-gray-950 to-black scroll-mt-8 relative overflow-hidden">
      {/* Background elements inspired by Dribbble designs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-[600px] h-[600px] bg-gradient-to-br from-green-500/10 via-emerald-500/15 to-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-gradient-to-tl from-blue-500/10 via-green-500/15 to-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Bold Dribbble-inspired section header */}
        <div className="text-center mb-24">
          <div className="relative inline-block mb-8">
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white">
              Network Stats
            </h2>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1.5 bg-gradient-to-r from-green-500 via-emerald-500 to-cyan-500 rounded-full" />
          </div>
          <p className="text-2xl text-gray-400 font-light max-w-4xl mx-auto leading-relaxed">
            Real-time metrics from our blockchain infrastructure and developer APIs
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] hover:scale-105 transition-all duration-300"
            >
              <div className="relative">
                <div className={`absolute inset-0 ${
                  stat.highlight ? 'bg-gradient-to-r from-emerald-400 to-green-500' : 'bg-gradient-to-r from-cyan-400 to-blue-500'
                } rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
                <div className="relative bg-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 hover:bg-gray-900/60 hover:border-gray-600/70 transition-all duration-300 shadow-2xl">

                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-shrink-0">
                      <div className={`absolute -inset-1 ${
                        stat.highlight ? 'bg-gradient-to-br from-emerald-400 to-green-500' : 'bg-gradient-to-br from-cyan-400 to-blue-500'
                      } rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                      <div className={`relative h-14 w-14 ${
                        stat.highlight ? 'bg-gradient-to-br from-emerald-400 to-green-500' : 'bg-gradient-to-br from-cyan-400 to-blue-500'
                      } rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-all duration-500`}>
                        <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon}/>
                        </svg>
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="text-sm text-gray-400 mb-2 font-medium tracking-wider uppercase">
                        {stat.label}
                      </div>
                      <div
                        className={`text-2xl font-black flex items-center ${
                          stat.highlight
                            ? 'bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent'
                            : 'bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'
                        }`}
                      >
                        {stat.isStatus && (
                          <span className="inline-block w-3 h-3 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
                        )}
                        {stat.value}
                      </div>
                    </div>
                  </div>

                  <div className="text-base text-gray-500">{stat.subtext}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modern developer endpoints section */}
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl hover:bg-gray-900/60 hover:border-gray-600/70 transition-all duration-300">
          <h3 className="text-3xl font-bold text-center mb-8 text-white">
            Developer Endpoints
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="text-sm text-gray-400 mb-3 font-medium tracking-wider uppercase">
                JSON-RPC Endpoint
              </div>
              <code
                className="block bg-gray-800/60 backdrop-blur-sm border border-gray-600/40 px-6 py-4 rounded-2xl text-sm text-cyan-300 font-mono hover:bg-gray-700/60 hover:border-gray-500/50 transition-all duration-300 cursor-pointer shadow-lg group-hover:scale-105"
                onClick={() =>
                  navigator.clipboard.writeText("https://rpc.norchain.org")
                }
                title="Click to copy"
              >
                https://rpc.norchain.org
              </code>
            </div>
            <div className="group">
              <div className="text-sm text-gray-400 mb-3 font-medium tracking-wider uppercase">
                REST API Base
              </div>
              <code
                className="block bg-gray-800/60 backdrop-blur-sm border border-gray-600/40 px-6 py-4 rounded-2xl text-sm text-cyan-300 font-mono hover:bg-gray-700/60 hover:border-gray-500/50 transition-all duration-300 cursor-pointer shadow-lg group-hover:scale-105"
                onClick={() => navigator.clipboard.writeText("https://api.norchain.org/v1")}
                title="Click to copy"
              >
                https://api.norchain.org/v1
              </code>
            </div>
            <div className="group">
              <div className="text-sm text-gray-400 mb-3 font-medium tracking-wider uppercase">
                WebSocket Stream
              </div>
              <code
                className="block bg-gray-800/60 backdrop-blur-sm border border-gray-600/40 px-6 py-4 rounded-2xl text-sm text-cyan-300 font-mono hover:bg-gray-700/60 hover:border-gray-500/50 transition-all duration-300 cursor-pointer shadow-lg group-hover:scale-105"
                onClick={() => navigator.clipboard.writeText("wss://ws.norchain.org")}
                title="Click to copy"
              >
                wss://ws.norchain.org
              </code>
            </div>
          </div>
          
          <div className="mt-10 grid md:grid-cols-2 gap-8 text-center">
            <div className="group">
              <div className="text-sm text-gray-400 mb-3 font-medium tracking-wider uppercase">
                Chain ID
              </div>
              <code
                className="block bg-gradient-to-r from-blue-800/60 to-cyan-800/60 backdrop-blur-sm border border-blue-600/40 px-6 py-4 rounded-2xl text-sm text-blue-300 font-mono hover:from-blue-700/60 hover:to-cyan-700/60 hover:border-blue-500/50 transition-all duration-300 cursor-pointer shadow-lg group-hover:scale-105"
                onClick={() => navigator.clipboard.writeText("65001")}
                title="Click to copy"
              >
                65001
              </code>
            </div>
            <div className="group">
              <div className="text-sm text-gray-400 mb-3 font-medium tracking-wider uppercase">
                Native Token
              </div>
              <code
                className="block bg-gradient-to-r from-purple-800/60 to-violet-800/60 backdrop-blur-sm border border-purple-600/40 px-6 py-4 rounded-2xl text-sm text-purple-300 font-mono hover:from-purple-700/60 hover:to-violet-700/60 hover:border-purple-500/50 transition-all duration-300 cursor-pointer shadow-lg group-hover:scale-105"
                onClick={() => navigator.clipboard.writeText("NOR")}
                title="Click to copy"
              >
                NOR
              </code>
            </div>
          </div>
        </div>

        {/* Enhanced floating elements */}
        <div className="absolute top-40 left-40 w-3 h-3 bg-emerald-400 rounded-full animate-pulse opacity-60" />
        <div className="absolute top-60 right-32 w-2 h-2 bg-green-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '1s'}} />
        <div className="absolute bottom-40 left-20 w-4 h-4 bg-cyan-400 rounded-lg rotate-45 animate-pulse opacity-40" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-60 right-40 w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '3s'}} />
      </div>
    </section>
  );
}
