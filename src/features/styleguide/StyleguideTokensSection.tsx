import React from 'react';
import { Sparkles, Layers, Type, CircleDot } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@/components/ui';

const COLOR_TOKENS = [
  { name: 'Navy 950', token: 'bg-sky-950', hex: '#082f49', role: 'Primary Nav & Active Pills' },
  { name: 'Navy 700', token: 'bg-sky-700', hex: '#0369a1', role: 'Links & Focus Rings' },
  { name: 'Amber 600', token: 'bg-amber-600', hex: '#d97706', role: 'Craft & Featured Accent' },
  { name: 'Zalo Blue', token: 'bg-[#0068FF]', hex: '#0068FF', role: 'Primary Conversion CTA' },
  { name: 'Emerald 600', token: 'bg-emerald-600', hex: '#059669', role: 'In-Stock & Paid' },
  { name: 'Rose 600', token: 'bg-rose-600', hex: '#e11d48', role: 'Discount & Destructive' },
  { name: 'Slate 900', token: 'bg-slate-900', hex: '#0f172a', role: 'Headings & Primary Text' },
  { name: 'Slate 50', token: 'bg-slate-50 border border-slate-200', hex: '#f8fafc', role: 'Page Canvas' },
];

const RADIUS_TIERS = [
  { label: 'rounded-lg (8px)', cls: 'rounded-lg', usage: 'Inputs, buttons, pagination' },
  { label: 'rounded-xl (12px)', cls: 'rounded-xl', usage: 'Cards, dropdowns, chips' },
  { label: 'rounded-2xl (16px)', cls: 'rounded-2xl', usage: 'Hero, category bar, modals' },
  { label: 'rounded-full', cls: 'rounded-full', usage: 'Status tags, pill CTAs' },
];

export function StyleguideTokensSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CircleDot className="w-5 h-5 text-sky-700" strokeWidth={1.75} />
            <CardTitle>1. Color Roles &amp; Brand Palette</CardTitle>
          </div>
          <Badge variant="navy" size="md">Navy + Amber + Crisp Slate</Badge>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {COLOR_TOKENS.map((item) => (
              <div key={item.name} className="rounded-xl border border-slate-200 p-3 bg-white space-y-2">
                <div className={`h-12 w-full rounded-lg ${item.token}`} />
                <div>
                  <p className="text-xs font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500 font-mono">{item.hex}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-700" strokeWidth={1.75} />
            <CardTitle>2. Glassmorphism &amp; Crisp Surface Tokens</CardTitle>
          </div>
          <Badge variant="amber" size="md">No nested backdrop-blur</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-sky-950 via-sky-900 to-slate-900 p-5 space-y-3 text-white">
              <div className="glass-nav rounded-xl px-4 py-2.5 text-xs font-semibold">
                .glass-nav — Dark translucent sticky header
              </div>
              <div className="glass-surface-dark rounded-xl px-4 py-3 text-xs font-semibold">
                .glass-surface-dark — Hero overlay button / pill
              </div>
              <div className="glass-surface rounded-xl px-4 py-3 text-xs font-semibold text-slate-900">
                .glass-surface — Light frosted floating dock / badge
              </div>
            </div>

            <div className="rounded-2xl bg-slate-100 p-5 space-y-3 border border-slate-200">
              <div className="glass-nav-light rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800">
                .glass-nav-light — Mobile bottom sticky bar
              </div>
              <div className="card-flat rounded-xl p-4 text-xs text-slate-700">
                <strong className="text-slate-900">.card-flat</strong> — Crisp white card for dense tables &amp; specs
              </div>
              <div className="card-lift bg-white border border-slate-200 rounded-xl p-4 text-xs text-slate-700">
                <strong className="text-slate-900">.card-lift</strong> — Interactive card with subtle hover lift
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex items-center gap-2">
            <Type className="w-5 h-5 text-sky-700" strokeWidth={1.75} />
            <CardTitle>3. Typography Scale (Be Vietnam Pro)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-extrabold text-slate-900 tracking-tight">Hero Display H1</p>
            <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Section Heading H2</p>
            <p className="text-base font-bold text-slate-900">Card / Modal Title (text-base)</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Body copy uses text-sm or text-base in slate-600 for crisp legibility on mobile and desktop.
            </p>
            <p className="text-xs text-slate-500">
              Secondary metadata label (text-xs) — avoid smaller micro-text on new storefront surfaces.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-600" strokeWidth={1.75} />
            <CardTitle>4. Unified Radius Scale (4 Tiers)</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {RADIUS_TIERS.map((tier) => (
              <div key={tier.label} className={`border border-slate-200 bg-slate-50 p-3.5 ${tier.cls}`}>
                <p className="text-xs font-bold text-slate-900">{tier.label}</p>
                <p className="text-xs text-slate-500 mt-1">{tier.usage}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
