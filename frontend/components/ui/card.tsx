export function Card({ children }: any) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      {children}
    </div>
  );
}