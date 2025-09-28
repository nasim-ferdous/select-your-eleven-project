import React from "react";
import SelectedCard from "../SelectedCard/SelectedCard";

const SelectedPlayers = ({ purchasedPlayers, removeData }) => {
  // console.log(purchasedPlayers);

  return (
    <div className="max-w-[1200px] mx-auto">
      {purchasedPlayers.map((player) => (
        <SelectedCard removeData={removeData} player={player}></SelectedCard>
      ))}
    </div>
  );
};

export default SelectedPlayers;
