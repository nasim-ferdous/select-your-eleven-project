import React, { useState } from "react";
import userImg from "../../assets/user-1.png";
import flagImg from "../../assets/Group.png";
import { toast } from "react-toastify";

const PlayerCard = ({
  player,
  availableBalence,
  setAvailableBalence,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleSelect = (playerData) => {
    const playerPrice = playerData.price_bdt
      .split("৳")
      .join("")
      .split(",")
      .join("");
    if (availableBalence < playerPrice) {
      toast("Not enough coins!!");
      return;
    }
    if (purchasedPlayers.length === 6) {
      toast("Six Player has alraedy been selected");
      return;
    }
    setIsSelected(true);
    setAvailableBalence(availableBalence - playerPrice);
    setPurchasedPlayers([...purchasedPlayers, playerData]);
  };
  return (
    <div className="card bg-base-100  shadow-sm p-3">
      <figure>
        <img
          className="w-full h-[300px] object-cover"
          src={player.player_image}
          alt="Shoes"
        />
      </figure>
      <div className="mt-4">
        <div className="flex">
          <img src={userImg} alt="" />
          <h2 className="card-title ml-2">{player.player_name}</h2>
        </div>
        <div className="flex justify-between mt-3 border-b-1 border-gray-300 pb-2">
          <div className="flex gap-2 items-center">
            <img className="w-[15px] h-[15px]" src={flagImg} alt="" />
            <span>{player.country}</span>
          </div>
          <button className="btn">{player.player_role}</button>
        </div>
        <div className="flex justify-between mt-3">
          <span className="font-bold">Rating</span>
          <span>{player.rating}</span>
        </div>

        <div className="flex justify-between mt-3">
          <p className="font-bold">{player.batting_style}</p>
          <p>{player.bowling_style}</p>
        </div>
        <div className="card-actions flex justify-between items-center mt-3">
          <p className="font-bold">
            Price: <span>{player.price_bdt}</span>
          </p>
          <button
            disabled={isSelected}
            onClick={() => {
              handleSelect(player);
            }}
            className="btn"
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
