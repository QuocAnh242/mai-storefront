'use client';

import React, { useState } from 'react';
import { MessageCircle, PhoneCall, Search, PackageOpen, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  EmptyState,
  Field,
  Input,
  Loading,
  Modal,
  Pagination,
  ProductCardSkeleton,
  Select,
  Textarea,
} from '@/components/ui';
import { ProductCard } from '@/features/products/ProductCard';
import type { Product } from '@/shared/types';
import { StyleguideTokensSection } from './StyleguideTokensSection';

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'sg-1',
    title: 'Kim tuyến nhũ vàng cao cấp hạt mịn 1/128',
    slug: 'kim-tuyen-nhu-vang-cao-cap',
    price: 45000,
    originalPrice: 55000,
    isContactPrice: false,
    unit: 'hũ 100g',
    description: 'Kim tuyến siêu sáng dùng cho thủ công, hoa sáp, resin.',
    categoryId: 'cat-kim-tuyen',
    categoryName: 'Bột Kim Tuyến',
    images: ['/hero.jpg'],
    isFeatured: true,
    displayOrder: 1,
    inStock: true,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'sg-2',
    title: 'Bột màu công nghiệp oxit sắt đỏ Y101 bao 25kg',
    slug: 'bot-mau-cong-nghiep-y101',
    price: 0,
    isContactPrice: true,
    unit: 'bao 25kg',
    description: 'Liên hệ Zalo để nhận báo giá sỉ theo số lượng.',
    categoryId: 'cat-bot-mau',
    categoryName: 'Bột Màu',
    images: ['/hero.jpg'],
    isFeatured: true,
    displayOrder: 2,
    inStock: false,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

export function StyleguideView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [page, setPage] = useState(2);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <Badge variant="amber" size="md">Dev-Only Preview · /styleguide</Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            MAI KIM TUYẾN — Design System Styleguide
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Live visual reference for Crafted Navy Glassmorphism &amp; clean e-commerce primitives.
          </p>
        </div>
        <Button variant="zalo" pill onClick={() => toast.success('Toast notification ready!')}>
          <CheckCircle2 className="w-4 h-4" />
          Test Toast
        </Button>
      </div>

      <StyleguideTokensSection />

      <Card>
        <CardHeader><CardTitle>5. Buttons &amp; Badges (@/components/ui)</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="zalo" pill><MessageCircle className="w-4 h-4" />Zalo Báo Giá</Button>
            <Button isLoading>Loading</Button>
            <Button variant="outline" size="icon" aria-label="Search"><Search className="w-4 h-4" /></Button>
          </div>

          <div className="rounded-xl bg-sky-950 p-4 flex flex-wrap items-center gap-3">
            <Button variant="glassDark" pill><PhoneCall className="w-4 h-4" />glassDark</Button>
            <Button variant="glassLight" pill>glassLight</Button>
            <Badge variant="glass" size="md">glass badge</Badge>
            <Badge variant="glassDark" size="md">glassDark badge</Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default" size="md">default</Badge>
            <Badge variant="navy" size="md">navy</Badge>
            <Badge variant="amber" size="md">amber</Badge>
            <Badge variant="emerald" size="md">emerald</Badge>
            <Badge variant="rose" size="md">rose -15%</Badge>
            <Badge variant="roseSoft" size="md">roseSoft</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>6. Form Controls &amp; Modals</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Field label="Tên sản phẩm" required hint="Ghi rõ quy cách đóng gói (kg, hũ 100g)">
              <Input placeholder="Ví dụ: Kim tuyến ngũ sắc..." />
            </Field>
            <Field label="Danh mục">
              <Select defaultValue="kim-tuyen">
                <option value="kim-tuyen">Bột Kim Tuyến</option>
                <option value="bot-mau">Bột Màu</option>
              </Select>
            </Field>
            <Field label="Ghi chú báo giá" error="Ví dụ trạng thái báo lỗi">
              <Textarea rows={2} hasError placeholder="Nhập ghi chú..." />
            </Field>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>Open Modal</Button>
              <Button variant="danger" size="sm" onClick={() => setConfirmOpen(true)}>Open ConfirmDialog</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>7. States: Empty, Loading &amp; Pagination</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <EmptyState
              icon={PackageOpen}
              title="Không tìm thấy sản phẩm phù hợp"
              description="Thử xóa bộ lọc hoặc liên hệ Zalo để được tư vấn trực tiếp."
              action={<Button variant="outline" size="sm">Xóa bộ lọc</Button>}
            />
            <div className="grid grid-cols-2 gap-4 items-center">
              <Loading size="md" text="Đang tải dữ liệu..." />
              <ProductCardSkeleton />
            </div>
            <Pagination page={page} totalPages={5} totalItems={48} onPageChange={setPage} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>8. Crisp Product Cards (Priced &amp; Contact States)</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SAMPLE_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal open={modalOpen} onOpenChange={setModalOpen} title="Preview Frosted Modal" description="Uses .glass-modal-backdrop and .glass-modal-panel">
        <div className="p-5 space-y-4">
          <p className="text-sm text-slate-600">Standardized Radix Dialog modal with Navy header.</p>
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setModalOpen(false)}>Đóng</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Xác nhận thao tác?"
        description="Always use ConfirmDialog instead of native browser confirmation dialogs."
        onConfirm={() => {
          setConfirmOpen(false);
          toast.success('Đã xác nhận!');
        }}
      />
    </main>
  );
}
