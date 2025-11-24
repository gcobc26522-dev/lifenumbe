import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Calculator, Disc } from 'lucide-react';
import { calculateNumerology } from './utils/numerology';
import { NumerologyResult } from './types';
import NumerologyGrid from './components/NumerologyGrid';

function App() {
  const [name, setName] = useState<string>('');
  const [dob, setDob] = useState<string>('');
  const [result, setResult] = useState<NumerologyResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (val.length <= 8) {
      setDob(val);
      setError('');
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dob || dob.length !== 8) {
        setError('請輸入完整的8位數字 (例如: 19930928)');
        return;
    }

    setIsCalculating(true);
    setResult(null);

    // Artificial delay for mystical suspense
    setTimeout(() => {
      const res = calculateNumerology(dob);
      if (res) {
          setResult(res);
      } else {
          setError('日期無效，請檢查輸入');
      }
      setIsCalculating(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-mystic-900 via-indigo-950 to-black text-slate-200 font-body overflow-x-hidden selection:bg-amber-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-purple-900/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-amber-900/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 flex flex-col items-center">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center items-center gap-3 mb-2 opacity-80">
             <Star className="w-5 h-5 text-amber-500" />
             <span className="text-amber-500 tracking-[0.4em] text-xs font-bold uppercase">Mystic Analysis</span>
             <Star className="w-5 h-5 text-amber-500" />
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 drop-shadow-lg">
            生命靈數九宮格
          </h1>
        </motion.header>

        {/* Input Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="w-full max-w-md mb-12"
        >
          <form onSubmit={handleCalculate} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-amber-600 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-black/80 backdrop-blur-xl rounded-lg p-8 border border-white/10 shadow-2xl">
              
              <div className="flex flex-col gap-6">
                {/* Name Input */}
                <div>
                  <label htmlFor="name" className="block text-amber-200/80 text-xs font-serif uppercase tracking-widest mb-3 text-center">
                    請輸入姓名
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="您的名字"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 text-center text-amber-100 px-4 py-3 rounded focus:outline-none focus:border-amber-500/50 transition-all font-serif text-2xl tracking-widest placeholder-white/10"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>

                {/* DOB Input */}
                <div>
                  <label htmlFor="dob" className="block text-amber-200/80 text-xs font-serif uppercase tracking-widest mb-3 text-center">
                    請輸入出生日期 (YYYYMMDD)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    id="dob"
                    placeholder="19930928"
                    value={dob}
                    onChange={handleInputChange}
                    maxLength={8}
                    className="w-full bg-white/5 border border-white/10 text-center text-amber-100 px-4 py-3 rounded focus:outline-none focus:border-amber-500/50 transition-all font-serif text-3xl tracking-[0.2em] placeholder-white/10"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
                
                {error && (
                  <p className="text-red-400 text-xs text-center font-serif tracking-wider">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={isCalculating || dob.length !== 8}
                  className="w-full bg-gradient-to-r from-amber-700 to-purple-800 hover:from-amber-600 hover:to-purple-700 text-amber-100 font-bold py-3 px-6 rounded shadow-lg transform active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-serif uppercase tracking-widest border border-white/5 mt-2"
                >
                  {isCalculating ? '占卜中...' : '揭示命盤'}
                </button>
              </div>
            </div>
          </form>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {result && !isCalculating && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              className="w-full flex flex-col gap-12 items-center"
            >
              
              {/* Top: The Grid (Now Much Larger) */}
              <div className="w-full flex flex-col items-center">
                 <div className="mb-6 text-center">
                    <h3 className="text-3xl font-serif text-amber-100 border-b border-amber-500/30 pb-2 px-12 inline-block">
                       {name ? `${name} 的` : ''}九宮命盤
                    </h3>
                 </div>
                 
                 <NumerologyGrid gridData={result.gridData} />
                 
                 {/* Legend */}
                 <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm md:text-base text-slate-400 font-serif">
                    <div className="flex items-center gap-2">
                       <span className="w-4 h-4 rounded-full border-2 border-red-500"></span>
                       <span>生日數 (圈)</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-green-500"></span>
                       <span>總數 (三角形)</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="w-4 h-4 border-2 border-amber-400"></span>
                       <span>命運數 (方塊)</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <Star className="w-4 h-4 text-yellow-400" />
                       <span>星座數 (星星)</span>
                    </div>
                 </div>
              </div>

              {/* Bottom: Analysis Text */}
              <div className="w-full max-w-4xl space-y-8 pt-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Calculation Breakdown */}
                    <motion.div 
                    className="relative overflow-hidden bg-white/5 p-8 rounded-lg border border-amber-500/10 h-full"
                    >
                    <div className="absolute top-0 right-0 p-4 opacity-10"><Calculator size={64} /></div>
                    <h2 className="text-amber-500 uppercase tracking-widest text-sm font-bold mb-4">計算過程</h2>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-serif text-white tracking-widest">{result.dateOfBirth}</span>
                    </div>
                    <div className="mt-4 text-xl text-slate-300 font-serif">
                        總和: <span className="text-green-400">{result.sum}</span> 
                        <span className="mx-3 text-slate-600">→</span>
                        命運數: <span className="text-amber-400 font-bold text-3xl">{result.lifePathNumber}</span>
                    </div>
                    </motion.div>

                    {/* Zodiac Info */}
                    <motion.div 
                    className="bg-gradient-to-br from-indigo-950/50 to-purple-950/30 p-8 rounded-lg border border-purple-500/30 flex items-center justify-between group hover:border-purple-500/60 transition-colors h-full"
                    >
                    <div>
                        <h3 className="text-purple-400 uppercase tracking-widest text-sm font-bold mb-2">所屬星座</h3>
                        <div className="text-4xl font-serif text-white">
                            {result.zodiac.name}
                        </div>
                        <div className="text-base text-indigo-300 mt-3 flex items-center gap-3">
                            <span className="px-3 py-1 bg-indigo-900 rounded text-xs uppercase tracking-wider">{result.zodiac.element}</span>
                            <span>對應數: <strong className="text-yellow-400 text-xl">{result.zodiac.number}</strong></span>
                        </div>
                    </div>
                    <div className="text-7xl text-purple-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:scale-110 transition-transform duration-500">
                        {result.zodiac.symbol}
                    </div>
                    </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

export default App;