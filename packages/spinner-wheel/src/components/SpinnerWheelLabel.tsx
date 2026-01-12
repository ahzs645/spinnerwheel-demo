/**
 * Label component - displays the currently selected segment text
 */

import React from 'react';
import type { SpinnerWheelLabelProps } from '../types/wheel';
import './SpinnerWheelLabel.css';

export const SpinnerWheelLabel: React.FC<SpinnerWheelLabelProps> = ({
  text,
  backgroundColor,
  showWinner = false,
  variant = 'white',
  className = '',
}) => {
  const classNames = [
    'spinner-wheel-label',
    `--${variant}`,
    text ? '--has-text' : '',
    showWinner ? '--winning' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const style: React.CSSProperties = backgroundColor
    ? {
        backgroundColor,
        boxShadow: `0 4px 20px ${backgroundColor}40`,
      }
    : {};

  return (
    <div className={classNames} style={style}>
      {text ? (
        <span className="spinner-wheel-label__text">{text}</span>
      ) : (
        <span className="spinner-wheel-label__prompt">Press &#9658; to spin the wheel</span>
      )}
    </div>
  );
};

export default SpinnerWheelLabel;
