import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";

const playersFetch = async () => {
  const res = await fetch("/players.json");
  return res.json();
};
const playersPromise = playersFetch();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalence, setAvailableBalence] = useState(6000000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);
  // console.log(purchasedPlayers);
  const removeData = (p) => {
    // console.log(p.id);

    const filteredData = purchasedPlayers.filter((ply) => ply.id !== p.id);
    setPurchasedPlayers(filteredData);
    setAvailableBalence(
      availableBalence +
        parseInt(p.price_bdt.split("৳").join("").split(",").join(""))
    );
  };

  return (
    <>
      <Navbar availableBalence={availableBalence}></Navbar>
      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        <h2 className="font-bold  text-2xl">
          {toggle
            ? "Available"
            : `Selected Player (${purchasedPlayers.length}/6)`}
        </h2>
        <div className="font-bold">
          <button
            onClick={() => setToggle(true)}
            className={`px-3 py-2 border-1 border-r-0 rounded-l-2xl cursor-pointer ${
              toggle && "bg-[#E7FE29]"
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`px-3 py-2 border-1 border-l-0 rounded-r-2xl cursor-pointer ${
              toggle || "bg-[#E7FE29]"
            }`}
          >
            Selected <span>({purchasedPlayers.length})</span>
          </button>
        </div>
      </div>
      {toggle ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <AvailablePlayers
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalence={availableBalence}
            setAvailableBalence={setAvailableBalence}
            playersPromise={playersPromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          removeData={removeData}
          purchasedPlayers={purchasedPlayers}
        ></SelectedPlayers>
      )}

      <ToastContainer />
    </>
  );
}

export default App;
