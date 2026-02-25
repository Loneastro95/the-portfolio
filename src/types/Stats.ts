import React from 'react';

export interface Stat {
  label: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
}
