export const PropertyActions = () => (
  <div className="bg-surface-light p-6 rounded-xl border border-border sticky top-28">
    <p className="text-3xl font-bold text-primary mb-4">$750,000</p>
    <p className="text-gray-600 mb-6">Precio de venta</p>

    <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors flex items-center justify-center gap-2">
      <span className="material-symbols-outlined">email</span>
      Contactar inmobiliaria
    </button>

    <button className="w-full mt-4 bg-secondary hover:bg-secondary/90 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors flex items-center justify-center gap-2">
      <span className="material-symbols-outlined">calendar_today</span>
      Agendar visita
    </button>
  </div>
);
