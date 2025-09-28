import React, { use } from "react";

import PlayerCard from "../PlayerCard/PlayerCard";

const AvailablePlayers = ({
  purchasedPlayers,
  setPurchasedPlayers,
  playersPromise,
  availableBalence,
  setAvailableBalence,
}) => {
  const players = use(playersPromise);
  // console.log(players);

  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
      {players.map((player) => (
        <PlayerCard
          purchasedPlayers={purchasedPlayers}
          setPurchasedPlayers={setPurchasedPlayers}
          availableBalence={availableBalence}
          setAvailableBalence={setAvailableBalence}
          player={player}
        ></PlayerCard>
      ))}
    </div>
  );
};

export default AvailablePlayers;
