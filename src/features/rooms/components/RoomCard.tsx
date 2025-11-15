"use client";

import { Room } from "../types";
import Link from "next/link";
import { useState } from "react";

type RoomCardProps = {
  room: Room;
};

export default function RoomCard({ room }: RoomCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Link href={`/rooms/${room.id}`}>
      <div className="group cursor-pointer w-full">
        <div className="relative overflow-hidden rounded-xl mb-3 bg-gray-200 h-64">
          <img
            src={room.image}
            alt={room.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-3 right-3 bg-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition shadow-md"
          >
            <span className="text-lg">{isFavorite ? "❤️" : "🤍"}</span>
          </button>
        </div>

        <div className="space-y-1 px-1">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-tight">
            {room.title}
          </h3>
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>{room.location}</span>
            {room.reviews && room.rating && (
              <span className="flex items-center gap-0.5">
                ⭐ {room.rating}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-900">
            từ <span className="font-bold">{(room.price / 1000000).toLocaleString("vi-VN", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}M</span> / đêm
          </p>
        </div>
      </div>
    </Link>
  );
}
