import type * as React from 'react';

export type IconName = string;
export interface IconProps { name: IconName; size?: number; strokeWidth?: number; label?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement | null;
export interface IconTileProps { name: IconName; label?: string; className?: string }
export declare function IconTile(props: IconTileProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = gelap (aksi utama). soft = satu-satunya tombol ungu, untuk "Jadwalkan Demo". */
  variant?: 'primary' | 'secondary' | 'soft' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  icon?: IconName;
  arrow?: boolean;
  href?: string;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface TagProps { tone?: 'brand' | 'neutral' | 'success' | 'warning'; icon?: IconName; children?: React.ReactNode }
export declare function Tag(props: TagProps): React.ReactElement;

export interface HeadlineProps {
  /** Kalimat utama, berwarna ink. */
  lead: React.ReactNode;
  /** Lanjutan berwarna ink-quiet dalam judul yang sama. */
  rest?: React.ReactNode;
  tag?: string | React.ReactNode;
  body?: React.ReactNode;
  size?: 'section' | 'display';
  align?: 'start' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  actions?: React.ReactNode;
}
export declare function Headline(props: HeadlineProps): React.ReactElement;

export interface FeatureItem { icon?: IconName; title: string; text: string }
export declare function FeatureList(props: { items: FeatureItem[]; columns?: 2 | 3 | 4 }): React.ReactElement;

export interface SegmentedOption { value: string; label: string; icon?: IconName }
export declare function Segmented(props: { options: SegmentedOption[]; value?: string; defaultValue?: string; onChange?: (v: string) => void; label?: string }): React.ReactElement;

export interface ShowcaseView extends SegmentedOption { title: string; caption: string; src?: string; alt?: string; slot?: string }
/** Panel kanvas dengan tangkapan layar asli; slot menampilkan nama placeholder selama gambar belum ada. */
export declare function Showcase(props: { views: ShowcaseView[]; ratio?: string; label?: string }): React.ReactElement;

export interface ProductItem { name: string; icon?: IconName; description?: string; audience?: string; href?: string }
export declare function ProductGrid(props: { items: ProductItem[]; columns?: number }): React.ReactElement;

export declare function Stat(props: { value?: React.ReactNode; label?: React.ReactNode; items?: { value: React.ReactNode; label: string }[] }): React.ReactElement;
export declare function Quote(props: { children: string; name: string; role?: string }): React.ReactElement;
export declare function FAQ(props: { items: { q: string; a: string }[]; openFirst?: boolean }): React.ReactElement;
export declare function CTABand(props: { title: string; text?: string; actions?: React.ReactNode }): React.ReactElement;

export interface TextFieldProps { label: string; name?: string; as?: 'input' | 'textarea' | 'select'; type?: string; placeholder?: string; defaultValue?: string; options?: string[]; required?: boolean; hint?: string; error?: string }
export declare function TextField(props: TextFieldProps): React.ReactElement;

export interface NavbarLink { label: string; href?: string; menu?: boolean; current?: boolean }
export declare function Navbar(props: { links?: NavbarLink[]; logo?: React.ReactNode; brand?: string; homeHref?: string; actions?: React.ReactNode }): React.ReactElement;
export declare function Footer(props: { text?: string; columns?: { title: string; links: string[] }[]; legal?: string; legalLinks?: React.ReactNode; brand?: string }): React.ReactElement;

declare global {
  interface Window {
    Trihaka: { Button: typeof Button; Tag: typeof Tag; Headline: typeof Headline; FeatureList: typeof FeatureList; Segmented: typeof Segmented; Showcase: typeof Showcase; ProductGrid: typeof ProductGrid; Stat: typeof Stat; Quote: typeof Quote; FAQ: typeof FAQ; CTABand: typeof CTABand; TextField: typeof TextField; Navbar: typeof Navbar; Footer: typeof Footer; Icon: typeof Icon; IconTile: typeof IconTile; iconNames: string[] };
  }
}
