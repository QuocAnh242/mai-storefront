import type { Metadata } from 'next';
import { PrivacyPolicyView } from '@/features/policies/PrivacyPolicyView';

export const metadata: Metadata = {
  title: 'Chính Sách Bảo Mật Thông Tin | MAI KIM TUYẾN',
  description:
    'Chính sách bảo mật thông tin khách hàng và đối tác mua sỉ lẻ tại Cửa hàng Mai Kim Tuyến Chợ Lớn TP.HCM.',
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView />;
}
