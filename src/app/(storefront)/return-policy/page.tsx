import type { Metadata } from 'next';
import { ReturnPolicyView } from '@/features/policies/ReturnPolicyView';

export const metadata: Metadata = {
  title: 'Chính Sách Đổi & Trả Hàng | MAI KIM TUYẾN',
  description:
    'Chính sách đổi trả hàng tại MAI KIM TUYẾN: tiếp nhận từ 13:30 - 17:30 trong vòng 3 ngày tùy mặt hàng.',
};

export default function ReturnPolicyPage() {
  return <ReturnPolicyView />;
}
