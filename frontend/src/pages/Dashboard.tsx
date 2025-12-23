import { SideMenu } from "../components/SideMenu";

export function Dashboard() {
  return (
    <div className="relative w-screen h-screen overflow-hidden p-2.5">
      <div
        className="
          absolute inset-0
          bg-center bg-cover
          bg-[url('/src/assets/images/backgrounds/dashboard.jpg')]
          blur-2xl
          scale-110
          -z-10
        "
      />
      <SideMenu />
      {/* Dark overlay opcional */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Conteúdo (não afetado) */}
      <div className="relative z-10 flex items-center justify-center h-full text-white">
        <h1 className="text-4xl font-bold">Dashboard</h1>
      </div>
    </div>
  );
}
