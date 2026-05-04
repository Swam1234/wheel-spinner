export default function AppLayout({ children }) {
  return (
    <div className="h-screen grid grid-cols-1 grid-rows-[1fr_3fr]">
      {children}
    </div>
  );
}
