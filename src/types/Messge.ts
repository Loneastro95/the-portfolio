import React from 'react';

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}