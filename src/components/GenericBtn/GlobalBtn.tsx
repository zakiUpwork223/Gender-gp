import React from 'react';
import Button from '@mui/material/Button';
import { ButtonProps as MuiButtonProps } from '@mui/material/Button';

interface GenericButtonProps extends MuiButtonProps {
  label: string;
  icon?: string; 
  iconPosition?: 'before' | 'after';
  iconHeight?: string | number; 
  iconWidth?: string | number; 
}

const GenericButton: React.FC<GenericButtonProps> = ({
  label,
  icon,
  iconPosition = 'after', 
  iconHeight = '10px', 
  iconWidth = 'auto', 
  ...props
}) => {
  return (
    <Button {...props}>
      {icon && iconPosition === 'before' && (
        <img
          src={icon}
          alt=""
          height={iconHeight}
          width={iconWidth}
          style={{ marginRight: '8px' }} 
        />
      )}
      {label}
      {icon && iconPosition === 'after' && (
        <img
          src={icon}
          alt=""
          height={iconHeight}
          width={iconWidth}
          style={{ marginLeft: '8px' }} 
        />
      )}
    </Button>
  );
};

export default GenericButton;
