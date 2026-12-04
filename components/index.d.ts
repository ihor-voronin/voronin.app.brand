import type * as React from 'react';
/** IV monogram and voronin.app logo. size = height in px; title="" = decorative. */
export interface MarkProps { variant?: 'icon' | 'logo' | 'wordmark'; size?: number; title?: string; className?: string }
export declare function Mark(props: MarkProps): React.ReactElement;
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'; full?: boolean }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface ProviderButtonProps { provider: 'google' | 'telegram'; action?: 'signin' | 'continue'; full?: boolean; disabled?: boolean; onClick?: () => void; className?: string }
export declare function ProviderButton(props: ProviderButtonProps): React.ReactElement;
export interface NoticeProps { tone?: 'error' | 'ok' | 'warn' | 'info'; title: string; children?: React.ReactNode; className?: string }
export declare function Notice(props: NoticeProps): React.ReactElement;
export interface ServiceBadgeProps { host: string; color?: string; className?: string }
export declare function ServiceBadge(props: ServiceBadgeProps): React.ReactElement;
export interface MethodRowProps { provider: 'google' | 'telegram'; linked?: boolean; account?: string; canUnlink?: boolean; onLink?: () => void; onUnlink?: () => void; className?: string }
export declare function MethodRow(props: MethodRowProps): React.ReactElement;
export interface LoginCardProps { service?: ServiceBadgeProps; providers?: Array<'google' | 'telegram'>; onSelect?: (provider: 'google' | 'telegram') => void; error?: { title: string; text?: React.ReactNode }; title?: string; lead?: string; termsHref?: string; privacyHref?: string; className?: string }
export declare function LoginCard(props: LoginCardProps): React.ReactElement;
export interface SiteFooterProps { variant?: 'full' | 'signature'; consent?: boolean; links?: Array<{ label: string; href: string }>; owner?: string; year?: number; className?: string }
export declare function SiteFooter(props: SiteFooterProps): React.ReactElement;
/* UI kit: classes in css/components.css («UI kit»); docs in docs/components/. */
export interface SiteHeaderProps { name?: string; domain?: string; mark?: string | React.ReactElement; homeHref?: string; links?: Array<{ label: string; href: string; current?: boolean }>; navLabel?: string; end?: React.ReactNode; sticky?: boolean; className?: string }
export declare function SiteHeader(props: SiteHeaderProps): React.ReactElement;
export interface SectionProps { id?: string; title: React.ReactNode; lead?: React.ReactNode; aside?: React.ReactNode; children?: React.ReactNode; className?: string }
export declare function Section(props: SectionProps): React.ReactElement;
export interface SectionNavProps { items: Array<{ id: string; label: string }>; current?: string; label?: string; className?: string }
export declare function SectionNav(props: SectionNavProps): React.ReactElement;
export interface FieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.SelectHTMLAttributes<HTMLSelectElement>, 'className'> { label: React.ReactNode; note?: string; hint?: React.ReactNode; error?: React.ReactNode; as?: 'input' | 'textarea' | 'select'; options?: Array<string | { value: string; label: string }>; mono?: boolean; className?: string }
export declare function Field(props: FieldProps): React.ReactElement;
export interface ChoiceProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> { label: React.ReactNode; hint?: React.ReactNode; className?: string }
export declare function Checkbox(props: ChoiceProps): React.ReactElement;
export declare function Radio(props: ChoiceProps): React.ReactElement;
export declare function Switch(props: ChoiceProps): React.ReactElement;
export type Tone = 'accent' | 'term' | 'ok' | 'warn' | 'danger' | 'quiet';
export declare function Tag(props: { tone?: Tone; children?: React.ReactNode; className?: string }): React.ReactElement;
export declare function OwnerTag(props: { children?: React.ReactNode; className?: string }): React.ReactElement;
export declare function Status(props: { tone?: 'ok' | 'warn' | 'danger' | 'off'; children?: React.ReactNode; className?: string }): React.ReactElement;
export declare function Rows(props: { label?: string; children?: React.ReactNode; className?: string }): React.ReactElement;
export interface RowProps { title: React.ReactNode; text?: React.ReactNode; detail?: React.ReactNode; lead?: React.ReactNode; end?: React.ReactNode; href?: string; current?: boolean; /** With href: only the title is the link, stretched over the row, so end/text may hold their own links and buttons */ stretch?: boolean; className?: string }
export declare function Row(props: RowProps): React.ReactElement;
export declare function Card(props: { title?: React.ReactNode; aside?: React.ReactNode; owner?: boolean; children?: React.ReactNode; className?: string }): React.ReactElement;
export interface TabsProps { tabs: Array<{ id: string; label: React.ReactNode; count?: number; content?: React.ReactNode }>; value?: string; onChange?: (id: string) => void; label?: string; id?: string; className?: string }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface DialogProps { open: boolean; onClose?: () => void; title: React.ReactNode; lead?: React.ReactNode; actions?: React.ReactNode; children?: React.ReactNode; className?: string }
export declare function Dialog(props: DialogProps): React.ReactElement;
export declare function EmptyState(props: { title: React.ReactNode; text?: React.ReactNode; icon?: React.ReactNode; action?: React.ReactNode; className?: string }): React.ReactElement;
export declare function Avatar(props: { name?: string; src?: string; size?: 'sm' | 'md' | 'lg'; className?: string }): React.ReactElement;
export declare function Spinner(props: { label?: string; size?: 'md' | 'lg'; className?: string }): React.ReactElement;
/** One toast; render inside <ul class="vo-toasts" aria-live="polite">. */
export declare function Toast(props: { tone?: 'ok' | 'warn' | 'danger'; status?: string; action?: React.ReactNode; children?: React.ReactNode; className?: string }): React.ReactElement;
declare global { interface Window { Voronin: { Mark: typeof Mark; Button: typeof Button; ProviderButton: typeof ProviderButton; Notice: typeof Notice; ServiceBadge: typeof ServiceBadge; MethodRow: typeof MethodRow; LoginCard: typeof LoginCard; SiteFooter: typeof SiteFooter;
  SiteHeader: typeof SiteHeader; Section: typeof Section; SectionNav: typeof SectionNav; Field: typeof Field; Checkbox: typeof Checkbox; Radio: typeof Radio; Switch: typeof Switch;
  Tag: typeof Tag; OwnerTag: typeof OwnerTag; Status: typeof Status; Rows: typeof Rows; Row: typeof Row; Card: typeof Card; Tabs: typeof Tabs; Dialog: typeof Dialog;
  EmptyState: typeof EmptyState; Avatar: typeof Avatar; Spinner: typeof Spinner; Toast: typeof Toast } } }
