import { formatCurrency, formatDate } from '@/lib/utils';
import type { QuotationStatus, RfqStatus, DocumentStatus } from './types';

export const money = (amount: number, currency: string) => formatCurrency(amount, currency);

export const shortDate = (iso: string) => formatDate(iso, { year: 'numeric', month: 'short', day: '2-digit' });

export const shortTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

export const RFQ_STATUS_LABEL: Record<RfqStatus, string> = {
  open: 'Open',
  quoted: 'Quoted',
  negotiating: 'Negotiating',
  awarded: 'Awarded',
  closed: 'Closed',
};

export const RFQ_STATUS_TONE: Record<RfqStatus, 'info' | 'success' | 'warning' | 'neutral'> = {
  open: 'info',
  quoted: 'info',
  negotiating: 'warning',
  awarded: 'success',
  closed: 'neutral',
};

export const QUOTATION_STATUS_LABEL: Record<QuotationStatus, string> = {
  submitted: 'Submitted',
  countered: 'Countered',
  accepted: 'Accepted',
  rejected: 'Rejected',
};

export const QUOTATION_STATUS_TONE: Record<QuotationStatus, 'info' | 'success' | 'warning' | 'danger'> = {
  submitted: 'info',
  countered: 'warning',
  accepted: 'success',
  rejected: 'danger',
};

export const DOCUMENT_STATUS_LABEL: Record<DocumentStatus, string> = {
  verified: 'Verified',
  pending: 'Pending review',
  rejected: 'Rejected',
};

export const DOCUMENT_STATUS_TONE: Record<DocumentStatus, 'success' | 'info' | 'warning'> = {
  verified: 'success',
  pending: 'info',
  rejected: 'warning',
};

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || '?';
