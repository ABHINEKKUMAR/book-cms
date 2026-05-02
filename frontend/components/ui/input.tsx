export function Input(props: any) {
  return (
    <input
      {...props}
      className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none"
    />
  );
}