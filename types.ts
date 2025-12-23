
import React from 'react';

export interface SlideContent {
  id: number;
  type: 'intro' | 'info' | 'problem' | 'research' | 'solution' | 'impact' | 'outro';
  title: string;
  subtitle?: string;
  content: string | string[];
  image?: string;
  visualComponent?: React.ReactNode;
}

export enum ReservationStatus {
  CONFIRMED = '확정',
  PENDING = '미확정',
  CANCELLED = '취소됨',
}
