import { Room } from "@/features/rooms/types";
import RoomGallery from "@/features/rooms/components/RoomGallery";
import Link from "next/link";

const ROOMS_DATA: Room[] = [
  {
    id: 1,
    title: "Căn hộ cao cấp trung tâm",
    location: "Quận 1, TP.HCM",
    price: 1200000,
    image: "/room1.jpg",
  },
  {
    id: 2,
    title: "Phòng studio có ban công",
    location: "Đà Nẵng",
    price: 850000,
    image: "/room2.jpg",
  },
  {
    id: 3,
    title: "Villa gần biển",
    location: "Nha Trang",
    price: 2500000,
    image: "/room3.jpg",
  },
  {
    id: 4,
    title: "Căn hộ tiện nghi gần trung tâm",
    location: "Hà Nội",
    price: 1000000,
    image: "/room4.jpg",
  },
];

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = ROOMS_DATA.find((r) => r.id === parseInt(id));

  if (!room) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Phòng không tìm thấy</h1>
          <Link href="/" className="text-red-500 hover:underline font-medium">
            ← Quay lại trang chủ
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white">
      {/* Header with back button */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-b border-gray-200">
        <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium text-sm flex items-center gap-2">
          ← Quay lại
        </Link>
      </div>

      {/* Gallery Section */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <RoomGallery image={room.image} title={room.title} />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column - Details */}
        <div className="lg:col-span-2">
          {/* Title and Location */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {room.title}
            </h1>
            <p className="text-xl text-gray-600 flex items-center gap-2">
              📍 {room.location}
            </p>
          </div>

          {/* Room Info Grid */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-gray-600 text-sm mb-2">Khách</p>
                <p className="text-lg font-semibold">2-4 khách</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-2">Phòng ngủ</p>
                <p className="text-lg font-semibold">2 phòng</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-2">Phòng tắm</p>
                <p className="text-lg font-semibold">1 phòng tắm</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Mô tả</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Đây là một căn phòng tuyệt vời với các tiện nghi hiện đại và đầy đủ. 
              Phòng được thiết kế với phong cách hiện đại, mang lại sự thoải mái tối đa 
              cho các khách hàng. Vị trí tuyệt vời, gần các khu vực mua sắm, ăn uống 
              và các điểm du lịch nổi tiếng.
            </p>
          </div>

          {/* Amenities */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tiện nghi</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                "WiFi miễn phí",
                "Điều hòa nhiệt độ",
                "Bếp đầy đủ",
                "Máy giặt",
                "Tủ lạnh",
                "Phòng tắm riêng",
                "TV",
                "Nệm thoải mái",
                "Khăn tắm sạch",
              ].map((amenity) => (
                <div key={amenity} className="flex items-center gap-3">
                  <span className="text-2xl">✓</span>
                  <span className="text-gray-700 font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Host Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Người cho thuê</h2>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-bold text-lg">Nguyễn Văn A</p>
                <p className="text-gray-600">Người cho thuê chuyên nghiệp</p>
                <p className="text-gray-600 text-sm mt-2">Phản hồi trong vòng 1 giờ · Tỷ lệ phản hồi 98%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Card */}
        <div className="lg:col-span-1">
          <div className="border border-gray-300 rounded-lg p-8 sticky top-24 shadow-sm">
            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">
                  {(room.price / 1000000).toLocaleString("vi-VN", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                  <span className="text-2xl">M</span>
                </span>
                <span className="text-gray-600">/ đêm</span>
              </div>
            </div>

            {/* Booking Info */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-semibold text-gray-900 block mb-2">
                    Nhận phòng
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-900 block mb-2">
                    Trả phòng
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-900 block mb-2">
                  Khách
                </label>
                <select className="w-full border border-gray-300 rounded-lg p-2 text-sm">
                  <option>1 khách</option>
                  <option>2 khách</option>
                  <option>3 khách</option>
                  <option>4 khách</option>
                </select>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="mb-6 pb-6 border-b border-gray-200 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">
                  {(room.price / 1000000).toLocaleString("vi-VN", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}M × 1 đêm
                </span>
                <span className="text-gray-900 font-medium">
                  {(room.price / 1000000).toLocaleString("vi-VN", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}M
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phí dịch vụ</span>
                <span className="text-gray-900 font-medium">200.000₫</span>
              </div>
            </div>

            {/* Total */}
            <div className="mb-6 pb-6 border-b border-gray-200 flex justify-between font-bold text-lg">
              <span>Tổng cộng</span>
              <span>
                {(room.price / 1000000 + 0.2).toLocaleString("vi-VN", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
                M
              </span>
            </div>

            {/* Booking Button */}
            <button className="w-full bg-red-500 text-white py-4 rounded-lg hover:bg-red-600 font-bold text-lg transition mb-4">
              Đặt phòng
            </button>

            <p className="text-center text-xs text-gray-600">
              Bạn chưa bị tính tiền
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
