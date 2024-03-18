//////////////////////////////////////////////////////////////////////////////////
//                                                                              //
//                                                                              //
//               Find all icons here:                                           //
//                                                                              //
//               https://mui.com/material-ui/material-icons/                    //
//                                                                              //
//                                                                              //
//////////////////////////////////////////////////////////////////////////////////
import React from 'react';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import RadioButtonChecked from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUnchecked from '@mui/icons-material/RadioButtonUnchecked';
import OpenInNew from '@mui/icons-material/OpenInNew';

export type IconSizeType = 'small' | 'medium' | 'large' | 'inherit';
export interface IconProps {
  icon: IconType;
  size?: IconSizeType;
  color?: string;
}
export function Icon({ icon, size = 'medium', color = 'white' }: IconProps) {
  const iconComponents: Record<IconType, JSX.Element> = {
    SaveAlt: <SaveAltIcon sx={{ color }} fontSize={size} />,
    Edit: <EditIcon sx={{ color }} />,
    Save: <SaveIcon sx={{ color }} />,
    RadioButtonChecked: <RadioButtonChecked sx={{ color }} />,
    RadioButtonUnchecked: <RadioButtonUnchecked sx={{ color }} />,
    OpenInNew: <OpenInNew sx={{ color }} />,
  };

  const selectedIcon = iconComponents[icon];

  return selectedIcon ? React.cloneElement(selectedIcon, { fontSize: size }) : null;
}

export type IconType = typeof iconRegistry[number];
export const iconRegistry = [
  'SaveAlt',
  'Edit',
  'Save',
  'RadioButtonChecked',
  'RadioButtonUnchecked',
  'OpenInNew',

] as const;
