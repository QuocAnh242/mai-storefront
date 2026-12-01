import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { INITIAL_STORE_SETTINGS } from '@/shared/constants/initialData';

export function PrivacyPolicyView() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
          <Link href="/" className="hover:text-sky-900 font-medium transition-colors">
            Trang chủ
          </Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-800 font-semibold">Chính sách bảo mật thông tin</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Chính Sách Bảo Mật Thông Tin
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            YOU PAY WE CARE · Kinh nghiệm buôn bán hơn 50 năm (từ 1980)
          </p>
        </header>

        <Card>
          <CardContent className="p-6 sm:p-8 space-y-8 text-sm sm:text-[15px] leading-relaxed text-slate-600">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                1. Mục đích và phạm vi thu thập thông tin
              </h2>
              <p>
                Khi quý khách liên hệ tư vấn báo giá qua Zalo, Hotline hoặc gửi đánh giá sản phẩm trên website{' '}
                <strong className="text-slate-900">MAI KIM TUYẾN</strong>, cửa hàng chỉ tiếp nhận các thông tin cần thiết bao gồm: họ tên người liên hệ, số điện thoại, địa chỉ giao nhận hàng / chành xe và nội dung đơn hàng.
              </p>
              <p>
                Quý khách tự chịu trách nhiệm về tính chính xác của thông tin liên hệ cung cấp khi trao đổi mua hàng.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                2. Phạm vi sử dụng thông tin
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Tư vấn quy cách, báo giá sỉ/lẻ và xác nhận đơn hàng với quý khách.</li>
                <li>Đóng gói, xuất biên nhận và bàn giao hàng hóa cho đơn vị vận chuyển / chành xe / nhà xe theo yêu cầu.</li>
                <li>Liên hệ hỗ trợ đổi trả hàng hoặc giải quyết các vấn đề phát sinh liên quan đến đơn hàng.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                3. Thời gian lưu trữ thông tin
              </h2>
              <p>
                Thông tin liên hệ và lịch sử giao dịch của quý khách được lưu trữ để phục vụ đối chiếu bảo hành, đổi trả và hỗ trợ đơn hàng sỉ/lẻ lặp lại cho đến khi quý khách có yêu cầu hủy bỏ hoặc cửa hàng ngừng hoạt động.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                4. Những người hoặc tổ chức có thể tiếp cận thông tin
              </h2>
              <p>
                <strong className="text-slate-900">MAI KIM TUYẾN</strong> cam kết bảo mật, không bán, trao đổi hoặc chia sẻ thông tin khách hàng cho bên thứ ba vì mục đích thương mại. Thông tin người nhận hàng chỉ được cung cấp trong phạm vi cần thiết cho:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Nhân viên trực tiếp tư vấn, đóng gói và giao nhận của cửa hàng.</li>
                <li>Đơn vị vận chuyển, bưu điện, nhà xe hoặc chành xe thực hiện giao hàng cho quý khách.</li>
                <li>Cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp theo quy định pháp luật.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                5. Quyền chỉnh sửa, xóa dữ liệu &amp; tiếp nhận khiếu nại
              </h2>
              <p>
                Quý khách có quyền yêu cầu kiểm tra, cập nhật, điều chỉnh hoặc xóa thông tin liên hệ của mình bất kỳ lúc nào, cũng như gửi khiếu nại nếu phát hiện thông tin bị sử dụng sai mục đích.
              </p>
            </section>

            <section className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2">
              <h2 className="text-base font-bold text-slate-900">
                Đơn vị thu thập và quản lý thông tin
              </h2>
              <p>
                Cửa hàng: <strong className="text-slate-900">MAI KIM TUYẾN</strong>
              </p>
              <p>
                Địa chỉ: <span className="text-slate-800">{INITIAL_STORE_SETTINGS.address}</span>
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
                  href={`mailto:${INITIAL_STORE_SETTINGS.email}`}
                  className="font-semibold text-sky-700 hover:underline break-words"
                >
                  {INITIAL_STORE_SETTINGS.email}
                </a>
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
