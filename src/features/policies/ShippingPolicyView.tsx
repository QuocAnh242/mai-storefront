import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { INITIAL_STORE_SETTINGS } from '@/shared/constants/initialData';

export function ShippingPolicyView() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
          <Link href="/" className="hover:text-sky-900 font-medium transition-colors">
            Trang chủ
          </Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-800 font-semibold">Cách thức giao hàng</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Cách Thức Giao Hàng
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            YOU PAY WE CARE · Kinh nghiệm buôn bán hơn 50 năm (từ 1980)
          </p>
        </header>

        <Card>
          <CardContent className="p-6 sm:p-8 space-y-8 text-sm sm:text-[15px] leading-relaxed text-slate-600">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                1. Quy định chung về giao hàng
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Cửa hàng <strong className="text-slate-900">không nhận ship COD</strong> (không thu hộ tiền hàng khi giao).
                </li>
                <li>
                  Cửa hàng chỉ hỗ trợ giao hàng đối với <strong className="text-slate-900">đơn hàng trên 1.000.000đ</strong>.
                </li>
                <li>
                  <strong className="text-slate-900">Freeship</strong> đối với khách hàng ở gần cửa hàng (khu vực Quận 5, TP. Hồ Chí Minh).
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                2. Đối với khách hàng chuyển khoản trước (tiền hàng + phí ship)
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Giao hàng toàn quốc thông qua bưu điện, nhà xe, chành xe hoặc đường hàng không (máy bay).
                </li>
                <li>
                  Cửa hàng tiến hành đóng gói và gửi hàng ngay sau khi nhận được thanh toán, đồng thời cung cấp biên nhận đầy đủ cho quý khách.
                </li>
                <li>
                  Quý khách có thể theo dõi lộ trình hàng hóa qua mã QR trên ứng dụng vận chuyển, nhà xe, hoặc liên hệ trực tiếp chủ xe / tài xế.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                3. Đối với khách hàng không chuyển khoản trước
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Quý khách vui lòng đến mua hàng trực tiếp tại cửa hàng:{' '}
                  <strong className="text-slate-900">{INITIAL_STORE_SETTINGS.address}</strong>.
                </li>
                <li>
                  Nếu ở xa, quý khách có thể nhờ người thân hoặc bạn bè tại TP. Hồ Chí Minh ghé cửa hàng mua hộ.
                </li>
                <li>
                  Nếu không có thời gian đến trực tiếp, quý khách vui lòng đặt Grab hoặc đơn vị giao nhận khác đến lấy hàng giúp cửa hàng (tài xế Grab ứng tiền trước đối với đơn hàng trên 1.000.000đ).
                </li>
              </ul>
            </section>

            <section className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2">
              <h2 className="text-base font-bold text-slate-900">
                Thông tin liên hệ hỗ trợ giao hàng
              </h2>
              <p>
                Người phụ trách: <strong className="text-slate-900">Quốc</strong>
              </p>
              <p>
                Hotline / Zalo:{' '}
                <a
                  href={`tel:${INITIAL_STORE_SETTINGS.zaloPhone}`}
                  className="font-bold text-sky-900 hover:underline"
                >
                  {INITIAL_STORE_SETTINGS.hotline}
                </a>
                {' · '}
                <a
                  href={`https://zalo.me/${INITIAL_STORE_SETTINGS.zaloPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sky-700 hover:underline"
                >
                  Nhắn Zalo
                </a>
              </p>
              <p>
                Địa chỉ: <span className="text-slate-800">{INITIAL_STORE_SETTINGS.address}</span>
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
