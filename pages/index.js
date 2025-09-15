import React, { useMemo, useState } from 'react';

export default function Home(){
  const [capital, setCapital] = useState(100);
  const [entry, setEntry] = useState(0.7460);
  const [exitPrice, setExitPrice] = useState(1.3352);
  const [leverage, setLeverage] = useState(1);

  const results = useMemo(()=>{
    const c = Number(capital) || 0;
    const e = Number(entry) || 0;
    const x = Number(exitPrice) || 0;
    const L = Number(leverage) || 1;

    const tokens = e > 0 ? c / e : 0;
    const finalValue = tokens * x;
    const spotProfit = finalValue - c;
    const spotProfitPct = c > 0 ? (spotProfit / c) * 100 : 0;
    const leveragedProfitUSD = spotProfit * L;
    const leveragedTotal = c + leveragedProfitUSD;
    const leveragedProfitPct = spotProfitPct * L;
    const adverseMoveToWipe = L > 0 ? 100 / L : Infinity;
    const liquidationPriceEstimate = e > 0 && adverseMoveToWipe < 100 ? e * (1 - adverseMoveToWipe / 100) : 0;

    return {
      tokens,
      finalValue: Number(finalValue.toFixed(8)),
      spotProfit: Number(spotProfit.toFixed(8)),
      spotProfitPct: Number(spotProfitPct.toFixed(4)),
      leveragedProfitUSD: Number(leveragedProfitUSD.toFixed(2)),
      leveragedTotal: Number(leveragedTotal.toFixed(2)),
      leveragedProfitPct: Number(leveragedProfitPct.toFixed(2)),
      adverseMoveToWipe: Number(adverseMoveToWipe.toFixed(3)),
      liquidationPriceEstimate: Number(liquidationPriceEstimate.toFixed(8))
    }
  }, [capital, entry, exitPrice, leverage])

  return (
    <div className='min-h-screen flex items-center'>
      <div className='container mx-auto'>
        <div className='bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8'>
          <header className='flex items-center justify-between mb-6'>
            <h1 className='text-2xl font-semibold'>Leverage P&amp;L Calculator</h1>
            <div className='text-sm text-slate-600'>Quick, clean & ready for deploy</div>
          </header>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='space-y-4'>
              <label className='block'>
                <div className='text-sm text-slate-700 mb-1'>Capital (USD)</div>
                <input type='number' value={capital} onChange={e=>setCapital(e.target.value)} className='w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-sky-300' />
              </label>

              <label className='block'>
                <div className='text-sm text-slate-700 mb-1'>Entry Price</div>
                <input type='number' step='any' value={entry} onChange={e=>setEntry(e.target.value)} className='w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-sky-300' />
              </label>

              <label className='block'>
                <div className='text-sm text-slate-700 mb-1'>Exit Price (Target)</div>
                <input type='number' step='any' value={exitPrice} onChange={e=>setExitPrice(e.target.value)} className='w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-sky-300' />
              </label>

              <label className='block'>
                <div className='text-sm text-slate-700 mb-1'>Leverage (x)</div>
                <input type='number' min='1' value={leverage} onChange={e=>setLeverage(e.target.value)} className='w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-sky-300' />
              </label>

              <div className='flex gap-3 mt-2'>
                <button onClick={()=>{navigator.clipboard?.writeText(JSON.stringify(results));}} className='px-4 py-2 bg-sky-500 text-white rounded-lg shadow'>Copy Results</button>
                <button onClick={()=>{ setCapital(100); setEntry(0); setExitPrice(0); setLeverage(1); }} className='px-4 py-2 border rounded-lg'>Reset</button>
              </div>
            </div>

            <div className='space-y-4'>
              <div className='p-4 bg-slate-50 rounded-lg border'>
                <h3 className='font-medium mb-2'>Position Summary</h3>
                <div className='text-sm text-slate-700'>Tokens: <strong>{Number(results.tokens.toFixed(6))}</strong></div>
                <div className='text-sm text-slate-700'>Final Value (spot): <strong>${results.finalValue}</strong></div>
                <div className='text-sm text-slate-700'>Spot Profit: <strong>${results.spotProfit} ({results.spotProfitPct}%)</strong></div>
              </div>

              <div className='p-4 bg-slate-50 rounded-lg border'>
                <h3 className='font-medium mb-2'>Leveraged Outcome</h3>
                <div className='text-sm text-slate-700'>Leveraged Profit (USD): <strong>${results.leveragedProfitUSD}</strong></div>
                <div className='text-sm text-slate-700'>Total After Trade: <strong>${results.leveragedTotal}</strong></div>
                <div className='text-sm text-slate-700'>Leveraged Return: <strong>{results.leveragedProfitPct}%</strong></div>
              </div>

              <div className='p-3 bg-amber-50 rounded-lg border-l-4 border-amber-300 text-sm'>
                ⚠️ Adverse move to wipe capital ≈ <strong>{results.adverseMoveToWipe}%</strong>. Estimated LONG liquidation price: <strong>{results.liquidationPriceEstimate > 0 ? results.liquidationPriceEstimate : '—'}</strong>
              </div>
            </div>
          </div>

          <footer className='mt-6 text-xs text-slate-500'>
            Note: This calculator provides estimates. Exchange margin/liquidation formulas, fees and funding rates vary — always double-check on your trading platform.
          </footer>
        </div>
      </div>
    </div>
  )
}
