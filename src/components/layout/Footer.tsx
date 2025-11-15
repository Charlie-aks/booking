export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-gray-200">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Hỗ trợ</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Trung tâm trợ giúp</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">An toàn</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Các tùy chọn hủy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Airbnb</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Trang chủ</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Về chúng tôi</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Tạo lối kéo</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Cộng đồng</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Diễn đàn</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Mạng xã hội</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Khám phá</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Pháp lý</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Quyền riêng tư</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Điều khoản</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Sơ đồ trang web</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">© 2025 Airbnb Clone. All rights reserved.</p>
          <div className="flex gap-6 mt-6 md:mt-0">
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Tiếng Việt</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">VND ₫</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
