export default function SpinButton({ children, onClick, isSpinning }) {
  return (
    <button
      className="font-bold text-4xl text-white uppercase tracking-wide bg-blue-500 px-24 py-4 rounded-lg shadow-black shadow-2xl cursor-pointer"
      onClick={onClick}
      disabled={isSpinning}
    >
      {children}
    </button>
  );
}
