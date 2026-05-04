import AppLayout from "./components/AppLayout";
import WheelSpinner from "./components/WheelSpinner";

export default function App() {
  return (
    <AppLayout>
      <header>
        <div className="h-full flex justify-center items-center">
          <img
            className="h-20 sm:h-28 md:h-36 lg:h-44 xl:h-52"
            src="logos/logo2.png"
            alt="logo"
          />
        </div>
      </header>
      <main>
        <WheelSpinner />
      </main>
      <footer></footer>
    </AppLayout>
  );
}
