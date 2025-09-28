import React from "react";

const SelectedCard = ({ player, removeData }) => {
  //   console.log(player);
  const handleRemoveData = () => {
    removeData(player);
  };

  return (
    <div className="flex justify-between items-center rounded-xl border-1 border-gray-300 p-3">
      <div className="flex gap-3">
        <img
          className="w-[50px] h-[50px] rounded-xl"
          src={player.player_image}
          alt=""
        />
        <div>
          <h1 className="font-bold">{player.player_name}</h1>
          <p className="text-xs">{player.player_role}</p>
        </div>
      </div>
      <div onClick={handleRemoveData}>
        <img src="https://i.ibb.co.com/xtLGT1qb/Vector.png" alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;
