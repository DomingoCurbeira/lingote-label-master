import { useState, useEffect } from 'react';
import { PRODUCTOS_DATA, INFO_FABRICANTE } from './data/productos';
import type { ProductoEtiqueta } from './data/productos';

function App() {
  const [selectedId, setSelectedId] = useState(PRODUCTOS_DATA[0].id);
  const [lote, setLote] = useState('');
  const [envasado, setEnvasado] = useState(new Date().toISOString().split('T')[0]);
  const [vencimiento, setVencimiento] = useState('');
  const [producto, setProducto] = useState<ProductoEtiqueta>(PRODUCTOS_DATA[0]);

  // Sincronización de producto y cálculo de fechas
  useEffect(() => {
    const p = PRODUCTOS_DATA.find(x => x.id === selectedId);
    if (p) {
      setProducto(p);
      
      // Calcular vencimiento a partir de la fecha de envasado seleccionada
      const dateVence = new Date(envasado);
      dateVence.setDate(dateVence.getDate() + p.vidaUtilDias);
      setVencimiento(dateVence.toISOString().split('T')[0]);

      // Generar Lote sugerido basado en la fecha de envasado
      const envDate = new Date(envasado);
      const loteSugerido = `L-${envDate.getFullYear().toString().slice(-2)}${(envDate.getMonth() + 1).toString().padStart(2, '0')}${envDate.getDate().toString().padStart(2, '0')}`;
      setLote(loteSugerido);
    }
  }, [selectedId, envasado]);

  // LÓGICA DE SELLOS DE ADVERTENCIA (Normativa CR)
  const hasCalorieStamp = producto.nutricion.calorias > 275;
  const hasSatFatStamp = (producto.nutricion.grasaSaturada * 9 / producto.nutricion.calorias) > 0.1;
  const hasSodiumStamp = producto.nutricion.sodio > 300;

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-100 p-4 lg:p-10 gap-10">
      
      {/* 1. PANEL DE CONTROL */}
      <aside className="no-print w-full lg:w-1/3 bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
        <header className="mb-8">
          <h1 className="text-2xl font-black text-slate-800 tracking-tighter uppercase leading-tight">Generador de Etiquetas <br/><span className="text-lingote-gold">Comerciales</span></h1>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold mt-2 italic">El Lingote Español • Estándar Premium</p>
        </header>

        <div className="space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">Producto a Etiquetar</label>
            <select 
              className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-slate-700 font-bold outline-none"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {PRODUCTOS_DATA.map(p => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">F. Envasado</label>
              <input type="date" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold" value={envasado} onChange={(e)=>setEnvasado(e.target.value)} />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">Vence</label>
              <input type="date" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-red-600" value={vencimiento} readOnly />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">Número de Lote</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold" value={lote} onChange={(e)=>setLote(e.target.value)} />
          </div>

          <div className="pt-8 border-t border-slate-100">
            <button onClick={handlePrint} className="w-full bg-slate-900 text-white font-black py-5 rounded-3xl hover:bg-slate-800 shadow-lg flex items-center justify-center gap-3">
              🖨️ IMPRIMIR ETIQUETA
            </button>
          </div>
        </div>
      </aside>

      {/* 2. VISTA PREVIA ETIQUETA (Optimizada para 10x10 cm) */}
      <main id="label-container" className="flex-1 flex items-start justify-center">
        <div className="bg-white w-[96mm] h-[96mm] shadow-2xl p-4 border border-slate-300 flex flex-col justify-start text-slate-900 leading-[1.1] overflow-hidden">
          
          <div className="flex justify-between items-center border-b-2 border-slate-900 pb-2 mb-2">
            <div className="flex items-center gap-3">
              <img src="/logo_lingote_oficial_ligero.png" alt="Logo" className="w-10 h-10 object-contain" />
              <div>
                <h2 className="text-lg font-black tracking-tighter leading-none">{INFO_FABRICANTE.nombre}</h2>
                <p className="text-[9px] font-black uppercase text-slate-500">{producto.nombre}</p>
              </div>
            </div>
            {/* SELLOS DE ADVERTENCIA */}
            <div className="flex gap-1 shrink-0">
               {hasCalorieStamp && <div className="w-8 h-8 bg-black text-white text-[5px] flex items-center justify-center text-center font-bold px-0.5 rounded-full border border-white leading-none tracking-tighter">EXCESO CALORÍAS</div>}
               {hasSatFatStamp && <div className="w-8 h-8 bg-black text-white text-[5px] flex items-center justify-center text-center font-bold px-0.5 rounded-full border border-white leading-none tracking-tighter">EXCESO GRASAS SATURADAS</div>}
               {hasSodiumStamp && <div className="w-8 h-8 bg-black text-white text-[5px] flex items-center justify-center text-center font-bold px-0.5 rounded-full border border-white leading-none tracking-tighter">EXCESO SODIO</div>}
            </div>
          </div>

          <div className="space-y-2 mb-2">
            <p className="text-[7px]"><span className="font-black uppercase">Ingredientes:</span> {producto.ingredientes}</p>
            <p className="text-[8px] font-black underline italic uppercase">{producto.alergenos}</p>
            
            {/* TABLA NUTRICIONAL COMPACTA */}
            <div className="border border-slate-900 text-[7px]">
              <div className="bg-slate-900 text-white font-black p-0.5 text-center uppercase tracking-tighter">Información Nutricional (por 100g)</div>
              <div className="grid grid-cols-2 divide-x divide-slate-900">
                <div className="p-0.5 space-y-0.5">
                  <div className="flex justify-between"><span>Energía:</span><span className="font-bold">{producto.nutricion.calorias} kcal</span></div>
                  <div className="flex justify-between"><span>Grasa Total:</span><span>{producto.nutricion.grasaTotal}g</span></div>
                  <div className="flex justify-between pl-1"><span>- Saturada:</span><span>{producto.nutricion.grasaSaturada}g</span></div>
                </div>
                <div className="p-0.5 space-y-0.5">
                  <div className="flex justify-between"><span>Carbohidratos:</span><span>{producto.nutricion.carbohidratos}g</span></div>
                  <div className="flex justify-between pl-1"><span>- Azúcares:</span><span>{producto.nutricion.azucares}g</span></div>
                  <div className="flex justify-between"><span>Proteína:</span><span>{producto.nutricion.proteina}g</span></div>
                  <div className="flex justify-between font-bold"><span>Sodio:</span><span>{producto.nutricion.sodio}mg</span></div>
                </div>
              </div>
            </div>

            <div className="space-y-0.5">
              <p className="text-[7px] leading-tight"><span className="font-black uppercase">Modo de empleo:</span> {producto.instrucciones}</p>
              <p className="text-[7px] italic text-slate-500">{producto.conservacion}</p>
            </div>
          </div>

          <div className="mt-auto pt-1 border-t border-slate-200 text-[6px] text-center space-y-1">
            <div className="flex justify-between font-black uppercase text-[7px] gap-1">
              <div className="border border-slate-300 p-0.5 flex-1">LOTE: {lote}</div>
              <div className="border border-slate-300 p-0.5 flex-1 text-slate-500">ENV: {envasado}</div>
              <div className="border border-slate-300 p-0.5 flex-1 text-red-600 italic">VENCE: {vencimiento}</div>
            </div>
            <div className="opacity-70">
              <p className="font-bold tracking-tight">Reg. Sanitario: {producto.registroSanitario} • {INFO_FABRICANTE.origen}</p>
              <p className="uppercase text-[5px]">{INFO_FABRICANTE.direccion}</p>
            </div>
            <p className="text-sm font-black border-t border-slate-900 pt-1 uppercase">Peso Neto: {producto.pesoNeto}</p>
          </div>
        </div>
      </main>

    </div>
  );
}

export default App;
