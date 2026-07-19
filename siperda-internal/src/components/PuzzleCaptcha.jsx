import { useEffect, useState } from "react";
import { FiCheck, FiRefreshCw, FiMove } from "react-icons/fi";

function PuzzleCaptcha({ onVerify }) {
  const [slider, setSlider] = useState(0);
  const [target, setTarget] = useState(65);
  const [verified, setVerified] = useState(false);

  const tolerance = 5;

  const generatePuzzle = () => {
    const newTarget = Math.floor(Math.random() * 35) + 45;

    setTarget(newTarget);
    setSlider(0);
    setVerified(false);

    onVerify(false);
  };

  useEffect(() => {
    generatePuzzle();
  }, []);

  const handleChange = (e) => {
    if (verified) return;

    const value = Number(e.target.value);

    setSlider(value);
  };

  const handleRelease = () => {
    if (verified) return;

    if (Math.abs(slider - target) <= tolerance) {
      setSlider(target);
      setVerified(true);
      onVerify(true);
    } else {
      setSlider(0);
      onVerify(false);
    }
  };

  return (
    <div className="mt-5">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-semibold text-white">Verifikasi Keamanan</p>

        {!verified && (
          <button
            type="button"
            onClick={generatePuzzle}
            className="text-gray-300 hover:text-cyan-300 transition"
          >
            <FiRefreshCw size={18} />
          </button>
        )}
      </div>

      {/* GAMBAR CAPTCHA */}
      <div className="relative w-full h-32 rounded-2xl overflow-hidden border border-white/20">
        <img
          src="/bg-pekanbaru.jpg"
          alt="Captcha"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/20"></div>

        {/* TARGET PUZZLE */}
        <div
          className="absolute top-10 w-10 h-10 border-2 border-dashed border-white/80 bg-black/30 rounded-md"
          style={{
            left: `calc(${target}% - 20px)`,
          }}
        ></div>

        {/* PUZZLE YANG DIGESER */}
        <div
          className={`absolute top-10 w-10 h-10 rounded-md border-2 transition-colors ${
            verified
              ? "border-green-400 bg-green-500/60"
              : "border-cyan-300 bg-cyan-400/70"
          }`}
          style={{
            left: `calc(${slider}% - 20px)`,
          }}
        >
          {verified && (
            <div className="w-full h-full flex items-center justify-center">
              <FiCheck className="text-white text-2xl" />
            </div>
          )}
        </div>
      </div>

      {/* SLIDER */}
      {!verified ? (
        <div className="mt-3">
          <div className="relative">
            <input
              type="range"
              min="5"
              max="95"
              value={slider}
              onChange={handleChange}
              onMouseUp={handleRelease}
              onTouchEnd={handleRelease}
              className="w-full cursor-pointer accent-cyan-400"
            />
          </div>

          <div className="flex items-center justify-center gap-2 mt-1 text-gray-300 text-xs">
            <FiMove />
            <span>Geser puzzle ke posisi yang sesuai</span>
          </div>
        </div>
      ) : (
        <div className="mt-3 flex items-center justify-center gap-2 bg-green-500/20 border border-green-400/30 rounded-xl py-2 text-green-300 text-sm font-semibold">
          <FiCheck />
          Verifikasi berhasil
        </div>
      )}
    </div>
  );
}

export default PuzzleCaptcha;
