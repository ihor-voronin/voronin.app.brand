import type * as React from 'react';
/** IV monogram and voronin.app logo. size = height in px; title="" = decorative. */
export interface MarkProps { variant?: 'icon' | 'logo' | 'wordmark'; size?: number; title?: string; className?: string }
export declare function Mark(props: MarkProps): React.ReactElement;
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost'; full?: boolean }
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
export interface SiteFooterProps { variant?: 'full' | 'signature'; links?: Array<{ label: string; href: string }>; owner?: string; year?: number; className?: string }
export declare function SiteFooter(props: SiteFooterProps): React.ReactElement;
declare global { interface Window { Voronin: { Mark: typeof Mark; Button: typeof Button; ProviderButton: typeof ProviderButton; Notice: typeof Notice; ServiceBadge: typeof ServiceBadge; MethodRow: typeof MethodRow; LoginCard: typeof LoginCard; SiteFooter: typeof SiteFooter } } }
