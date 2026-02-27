import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, ShieldAlert, Building2, Ruler, DoorOpen, ArrowRightLeft, 
  FileText, Info, Sun, Lightbulb, Eye, Grid3X3, Activity, LayoutDashboard
} from 'lucide-react';
import { motion } from 'motion/react';

// --- SHARED COMPONENTS ---
const ResultCard = ({ title, value, required, unit, passed, icon: Icon, color = 'emerald' }: any) => (
  <div className={`p-5 rounded-xl border ${passed ? `bg-${color}-50/50 border-${color}-200` : 'bg-red-50/50 border-red-200'} transition-colors`}>
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-2 text-slate-700 font-medium">
        <Icon className="w-5 h-5 opacity-70" />
        {title}
      </div>
      {passed ? (
        <span className={`flex items-center gap-1 text-xs font-bold text-${color}-700 bg-${color}-100 px-2 py-1 rounded-md uppercase tracking-wider`}>
          <ShieldCheck className="w-3.5 h-3.5" /> Đạt
        </span>
      ) : (
        <span className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 px-2 py-1 rounded-md uppercase tracking-wider">
          <ShieldAlert className="w-3.5 h-3.5" /> Không Đạt
        </span>
      )}
    </div>
    
    <div className="flex items-end gap-4 mt-4">
      <div>
        <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Thực tế</div>
        <div className={`text-2xl font-mono font-bold ${passed ? `text-${color}-900` : 'text-red-900'}`}>
          {value}<span className="text-sm font-sans font-normal ml-1 opacity-60">{unit}</span>
        </div>
      </div>
      <div className="h-8 w-px bg-slate-200 mx-2"></div>
      <div>
        <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Yêu cầu</div>
        <div className="text-lg font-mono font-medium text-slate-700">
          {required}<span className="text-sm font-sans font-normal ml-1 opacity-60">{unit}</span>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// MODULE 1: FIRE SAFETY (PCCC)
// ==========================================
type BuildingType = 'residential' | 'office' | 'commercial' | 'industrial';
const FIRE_STANDARDS: Record<BuildingType, any> = {
  residential: { name: 'Chung cư / Căn hộ', maxDist1Exit: 25, maxDist2Exits: 40, minCorridorWidth: 1.2 },
  office: { name: 'Văn phòng / Hành chính', maxDist1Exit: 25, maxDist2Exits: 50, minCorridorWidth: 1.2 },
  commercial: { name: 'Trung tâm thương mại', maxDist1Exit: 20, maxDist2Exits: 40, minCorridorWidth: 1.5 },
  industrial: { name: 'Nhà máy / Xưởng sản xuất', maxDist1Exit: 30, maxDist2Exits: 60, minCorridorWidth: 1.5 },
};

const FireSafetyModule = () => {
  const [buildingType, setBuildingType] = useState<BuildingType>('office');
  const [occupants, setOccupants] = useState<number>(120);
  const [exitCount, setExitCount] = useState<number>(2);
  const [travelDistance, setTravelDistance] = useState<number>(35);
  const [corridorWidth, setCorridorWidth] = useState<number>(1.5);
  const [doorWidth, setDoorWidth] = useState<number>(1.0);

  const evaluation = useMemo(() => {
    const std = FIRE_STANDARDS[buildingType];
    const minExitsRequired = occupants > 50 ? 2 : 1;
    const exitsPass = exitCount >= minExitsRequired;
    const maxAllowedDist = exitCount === 1 ? std.maxDist1Exit : std.maxDist2Exits;
    const distancePass = travelDistance <= maxAllowedDist;
    const capacityWidthReq = Math.max(1.0, (occupants / 100) * 1.0);
    const requiredCorridorWidth = Math.max(std.minCorridorWidth, capacityWidthReq);
    const corridorPass = corridorWidth >= requiredCorridorWidth;
    const requiredDoorWidth = occupants > 50 ? 1.2 : 0.9;
    const doorPass = doorWidth >= requiredDoorWidth;
    const overallPass = exitsPass && distancePass && corridorPass && doorPass;

    return { std, minExitsRequired, exitsPass, maxAllowedDist, distancePass, requiredCorridorWidth, corridorPass, requiredDoorWidth, doorPass, overallPass };
  }, [buildingType, occupants, exitCount, travelDistance, corridorWidth, doorWidth]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* INPUTS */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-600" /> Thông số công trình
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Loại hình công trình</label>
              <select value={buildingType} onChange={(e) => setBuildingType(e.target.value as BuildingType)} className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none">
                {Object.entries(FIRE_STANDARDS).map(([key, std]) => <option key={key} value={key}>{std.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex justify-between">
                <span>Số lượng người lớn nhất</span><span className="text-slate-400 font-mono text-xs">{occupants} người</span>
              </label>
              <input type="range" min="10" max="1000" step="10" value={occupants} onChange={(e) => setOccupants(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Số lượng lối thoát nạn</label>
              <div className="flex gap-3">
                {[1, 2, 3, 4].map(num => (
                  <button key={num} onClick={() => setExitCount(num)} className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${exitCount === num ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{num}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex justify-between">
                <span>Khoảng cách thoát nạn xa nhất</span><span className="text-slate-400 font-mono text-xs">{travelDistance} m</span>
              </label>
              <input type="range" min="5" max="100" step="1" value={travelDistance} onChange={(e) => setTravelDistance(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex justify-between">
                <span>Chiều rộng hành lang</span><span className="text-slate-400 font-mono text-xs">{corridorWidth.toFixed(1)} m</span>
              </label>
              <input type="range" min="0.8" max="3.0" step="0.1" value={corridorWidth} onChange={(e) => setCorridorWidth(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex justify-between">
                <span>Chiều rộng cửa thoát</span><span className="text-slate-400 font-mono text-xs">{doorWidth.toFixed(1)} m</span>
              </label>
              <input type="range" min="0.6" max="2.0" step="0.1" value={doorWidth} onChange={(e) => setDoorWidth(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
            </div>
          </div>
        </div>
      </div>

      {/* RESULTS */}
      <div className="lg:col-span-8 space-y-6">
        <motion.div key={evaluation.overallPass ? 'pass' : 'fail'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-6 rounded-2xl border-2 flex items-center justify-between ${evaluation.overallPass ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-red-500 border-red-600 text-white'}`}>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Kết luận thẩm tra PCCC</h2>
            <div className="text-3xl font-bold flex items-center gap-3">
              {evaluation.overallPass ? <><ShieldCheck className="w-8 h-8" /> ĐẠT TIÊU CHUẨN</> : <><ShieldAlert className="w-8 h-8" /> KHÔNG ĐẠT</>}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ResultCard title="Số lượng lối thoát" value={exitCount} required={`≥ ${evaluation.minExitsRequired}`} unit="lối" passed={evaluation.exitsPass} icon={DoorOpen} />
          <ResultCard title="Khoảng cách thoát nạn" value={travelDistance} required={`≤ ${evaluation.maxAllowedDist}`} unit="m" passed={evaluation.distancePass} icon={ArrowRightLeft} />
          <ResultCard title="Chiều rộng hành lang" value={corridorWidth} required={`≥ ${evaluation.requiredCorridorWidth.toFixed(1)}`} unit="m" passed={evaluation.corridorPass} icon={Ruler} />
          <ResultCard title="Chiều rộng cửa thoát" value={doorWidth} required={`≥ ${evaluation.requiredDoorWidth.toFixed(1)}`} unit="m" passed={evaluation.doorPass} icon={DoorOpen} />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODULE 2: LIGHTING (CHIẾU SÁNG)
// ==========================================
type RoomType = 'living' | 'office' | 'corridor' | 'precision';
const LIGHT_STANDARDS: Record<RoomType, any> = {
  living: { name: 'Phòng khách / Sinh hoạt chung', minLux: 300, minUniformity: 0.4, maxUGR: 22 },
  office: { name: 'Văn phòng làm việc', minLux: 500, minUniformity: 0.6, maxUGR: 19 },
  corridor: { name: 'Hành lang / Cầu thang', minLux: 100, minUniformity: 0.4, maxUGR: 28 },
  precision: { name: 'Phòng kỹ thuật / Chế tác', minLux: 750, minUniformity: 0.7, maxUGR: 16 },
};

const LightingModule = () => {
  const [roomType, setRoomType] = useState<RoomType>('living');
  const [avgLux, setAvgLux] = useState<number>(320);
  const [uniformity, setUniformity] = useState<number>(0.5);
  const [ugr, setUgr] = useState<number>(20);

  const evaluation = useMemo(() => {
    const std = LIGHT_STANDARDS[roomType];
    const luxPass = avgLux >= std.minLux;
    const uniPass = uniformity >= std.minUniformity;
    const ugrPass = ugr <= std.maxUGR;
    const overallPass = luxPass && uniPass && ugrPass;
    return { std, luxPass, uniPass, ugrPass, overallPass };
  }, [roomType, avgLux, uniformity, ugr]);

  // Simulate sensor points based on average lux and uniformity
  // Min lux = avgLux * uniformity. We distribute points between minLux and maxLux
  const minLuxVal = Math.round(avgLux * uniformity);
  const maxLuxVal = Math.round(avgLux + (avgLux - minLuxVal)); // Rough approximation for visual
  
  const sensors = [
    { id: 1, top: '20%', left: '20%', val: minLuxVal + Math.round((maxLuxVal - minLuxVal) * 0.2) },
    { id: 2, top: '20%', left: '80%', val: minLuxVal + Math.round((maxLuxVal - minLuxVal) * 0.3) },
    { id: 3, top: '50%', left: '50%', val: maxLuxVal }, // Center usually brightest
    { id: 4, top: '80%', left: '30%', val: minLuxVal }, // Corner usually darkest
    { id: 5, top: '75%', left: '75%', val: minLuxVal + Math.round((maxLuxVal - minLuxVal) * 0.5) },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* INPUTS */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-500" /> Thông số chiếu sáng
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Loại không gian</label>
              <select value={roomType} onChange={(e) => setRoomType(e.target.value as RoomType)} className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-amber-500 focus:border-amber-500 block p-2.5 outline-none">
                {Object.entries(LIGHT_STANDARDS).map(([key, std]) => <option key={key} value={key}>{std.name}</option>)}
              </select>
            </div>
            
            <div className="h-px bg-slate-100 my-2"></div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex justify-between">
                <span>Độ rọi trung bình (E<sub className="text-[10px]">m</sub>)</span>
                <span className="text-slate-400 font-mono text-xs">{avgLux} lux</span>
              </label>
              <input type="range" min="50" max="1500" step="10" value={avgLux} onChange={(e) => setAvgLux(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              <p className="text-[10px] text-slate-500 mt-1">Mức độ sáng tổng thể của không gian.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex justify-between">
                <span>Độ đồng đều (U<sub className="text-[10px]">0</sub>)</span>
                <span className="text-slate-400 font-mono text-xs">{uniformity.toFixed(2)}</span>
              </label>
              <input type="range" min="0.1" max="1.0" step="0.05" value={uniformity} onChange={(e) => setUniformity(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              <p className="text-[10px] text-slate-500 mt-1">Tỷ lệ giữa độ rọi tối thiểu và trung bình. Càng cao càng ít vùng tối.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex justify-between">
                <span>Độ chói (UGR)</span>
                <span className="text-slate-400 font-mono text-xs">{ugr}</span>
              </label>
              <input type="range" min="10" max="35" step="1" value={ugr} onChange={(e) => setUgr(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              <p className="text-[10px] text-slate-500 mt-1">Chỉ số chói lóa khó chịu. Càng thấp càng tốt cho mắt.</p>
            </div>
          </div>
        </div>
      </div>

      {/* RESULTS & SIMULATION */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* VISUAL SIMULATION */}
        <div className="bg-slate-900 rounded-2xl overflow-hidden relative shadow-inner border border-slate-800" style={{ height: '320px' }}>
          {/* Background Image (Modern Living Room) */}
          <div 
            className="absolute inset-0 opacity-60 bg-cover bg-center transition-opacity duration-500"
            style={{ 
              backgroundImage: 'url(https://images.unsplash.com/photo-1583847268964-b28ce8f52859?q=80&w=2000&auto=format&fit=crop)',
              filter: `brightness(${Math.min(1.5, avgLux / 400)}) contrast(${1 + (uniformity - 0.5)})`
            }}
          />
          
          {/* Overlay Gradient for UGR effect */}
          {ugr > 22 && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-white opacity-20 blur-2xl rounded-full mix-blend-overlay pointer-events-none" />
          )}

          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 border border-white/10">
            <Activity className="w-3.5 h-3.5 text-amber-400" />
            Mô phỏng điểm đo thực tế (Lux Map)
          </div>

          {/* Sensors */}
          {sensors.map(sensor => (
            <motion.div
              key={sensor.id}
              initial={false}
              animate={{ backgroundColor: sensor.val < evaluation.std.minLux ? 'rgba(239, 68, 68, 0.9)' : 'rgba(245, 158, 11, 0.9)' }}
              className="absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex items-center justify-center text-white font-mono text-xs font-bold shadow-[0_0_15px_rgba(0,0,0,0.5)] border-2 border-white/20 backdrop-blur-sm"
              style={{ top: sensor.top, left: sensor.left }}
            >
              {sensor.val}
            </motion.div>
          ))}
        </div>

        {/* OVERALL STATUS */}
        <motion.div key={evaluation.overallPass ? 'pass' : 'fail'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-6 rounded-2xl border-2 flex items-center justify-between ${evaluation.overallPass ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-red-500 border-red-600 text-white'}`}>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Kết luận chiếu sáng</h2>
            <div className="text-3xl font-bold flex items-center gap-3">
              {evaluation.overallPass ? <><ShieldCheck className="w-8 h-8" /> ĐẠT TIÊU CHUẨN</> : <><ShieldAlert className="w-8 h-8" /> KHÔNG ĐẠT</>}
            </div>
          </div>
        </motion.div>

        {/* METRICS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ResultCard title="Độ rọi (E)" value={avgLux} required={`≥ ${evaluation.std.minLux}`} unit="lux" passed={evaluation.luxPass} icon={Lightbulb} color="amber" />
          <ResultCard title="Độ đồng đều" value={uniformity.toFixed(2)} required={`≥ ${evaluation.std.minUniformity}`} unit="" passed={evaluation.uniPass} icon={Grid3X3} color="amber" />
          <ResultCard title="Độ chói (UGR)" value={ugr} required={`≤ ${evaluation.std.maxUGR}`} unit="" passed={evaluation.ugrPass} icon={Eye} color="amber" />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN APP CONTAINER
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState<'fire' | 'light'>('light'); // Default to light based on user request

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center shadow-sm">
              <LayoutDashboard className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">BuildCheck Pro</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Nền tảng Thẩm tra Công trình</p>
            </div>
          </div>
          
          {/* TAB NAVIGATION */}
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('fire')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'fire' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <ShieldCheck className="w-4 h-4" /> PCCC
            </button>
            <button 
              onClick={() => setActiveTab('light')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'light' ? 'bg-white text-amber-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Sun className="w-4 h-4" /> Chiếu sáng
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        {activeTab === 'fire' ? <FireSafetyModule /> : <LightingModule />}
      </main>
    </div>
  );
}
