import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { INITIAL_STORE_SETTINGS } from '@/shared/constants/initialData';

export function ReturnPolicyView() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
          <Link href="/" className="hover:text-sky-900 font-medium transition-colors">
            Trang chủ
          </Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-800 font-semibold">Chính sách đổi và trả hàng</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Chính Sách Đổi &amp; Trả Hàng
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            YOU PAY WE CARE · Kinh nghiệm buôn bán hơn 50 năm (từ 1980)
          </p>
        </header>

        <Card>
          <CardContent className="p-6 sm:p-8 space-y-8 text-sm sm:text-[15px] leading-relaxed text-slate-600">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                1. Thời gian tiếp nhận đổi trả
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Khung giờ tiếp nhận đổi trả hàng:{' '}
                  <strong className="text-slate-900">13:30 – 17:30</strong> (1h30 chiều đến 5h30).
                </li>
                <li>
                  Thời hạn đổi trả:{' '}
                  <strong className="text-slate-900">trong vòng 3 ngày</strong> kể từ ngày mua hàng (tùy từng mặt hàng cụ thể).
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                2. Điều kiện áp dụng đổi trả
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Sản phẩm còn nguyên tem nhãn, bao bì, đúng quy cách ban đầu và chưa qua sử dụng.
                </li>
                <li>
                  Sản phẩm không bị ẩm mốc, hư hỏng hoặc biến dạng do bảo quản sai cách.
                </li>
                <li>
                  Quý khách vui lòng mang theo hóa đơn hoặc biên nhận mua hàng để cửa hàng đối chiếu nhanh chóng.
                </li>
                <li>
                  Một số mặt hàng đặc thù (hàng pha màu theo yêu cầu, hàng cắt lẻ hoặc hàng thanh lý) sẽ được nhân viên thông báo rõ điều kiện ngay khi mua.
                </li>
              </ul>
            </section>

            <section className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2">
              <h2 className="text-base font-bold text-slate-900">
                Địa điểm &amp; liên hệ hỗ trợ đổi trả
              </h2>
              <p>
                Địa chỉ tiếp nhận:{' '}
                <strong className="text-slate-900">{INITIAL_STORE_SETTINGS.address}</strong>
              </p>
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
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
