import { useState } from "react";
import { Wheel } from "react-custom-roulette-r19";
import SpinButton from "./SpinButton";

const data = [
  { option: "0" },
  { option: "1" },
  { option: "2" },
  { option: "0" },
  { option: "1" },
  { option: "2" },
  { option: "0" },
  { option: "1" },
  { option: "2" },
  { option: "0" },
  { option: "1" },
  { option: "2" },
];

export default function WheelSpinner() {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);

  const handleSpinClick = () => {
    const newPrizeNumber = Math.floor(Math.random() * data.length);
    setPrizeNumber(newPrizeNumber);
    setMustSpin(true);
  };

  return (
    <div className="h-full flex flex-col justify-center items-center gap-5">
      <Wheel
        mustStartSpinning={mustSpin}
        prizeNumber={prizeNumber}
        data={data}
        onStopSpinning={() => {
          setMustSpin(false);
        }}
      />
      <SpinButton isSpinning={mustSpin} onClick={handleSpinClick}>
        Spin
      </SpinButton>
    </div>
  );
}
