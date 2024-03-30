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
import LaunchIcon from '@mui/icons-material/Launch';
import RadioButtonChecked from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUnchecked from '@mui/icons-material/RadioButtonUnchecked';
import OpenInNew from '@mui/icons-material/OpenInNew';
import Cancel from '@mui/icons-material/Cancel';
import AccountCircle from '@mui/icons-material/AccountCircle';
import ListAltIcon from '@mui/icons-material/ListAlt';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

export type IconSizeType = 'small' | 'medium' | 'large' | 'inherit';
export interface IconProps {
  icon: IconType;
  size?: IconSizeType;
  color?: string;
}
export function Icon({ icon, size = 'medium', color = 'white' }: IconProps) {
  const iconComponents: Record<IconType, JSX.Element> = {
    SaveAlt: <SaveAltIcon sx={{ color }} fontSize={size} />,
    Edit: <EditIcon sx={{ color }} fontSize={size} />,
    Save: <SaveIcon sx={{ color }} fontSize={size} />,
    RadioButtonChecked: <RadioButtonChecked sx={{ color }} fontSize={size} />,
    RadioButtonUnchecked: <RadioButtonUnchecked sx={{ color }} fontSize={size} />,
    OpenInNew: <OpenInNew sx={{ color }} fontSize={size} />,
    Cancel: <Cancel sx={{ color }} fontSize={size} />,
    AccountCircle: <AccountCircle sx={{ color }} fontSize={size} />,
    ListAltIcon: <ListAltIcon sx={{ color }} fontSize={size} />,
    DragIndicatorIcon: <DragIndicatorIcon sx={{ color }} fontSize={size} />,
    LaunchIcon: <LaunchIcon sx={{ color }} fontSize={size} />,
    MenuOpenIcon: <MenuOpenIcon sx={{ color }} fontSize={size} />,
    CheckBoxOutlineBlankIcon: <CheckBoxOutlineBlankIcon sx={{ color }} fontSize={size} />,
    CheckBoxIcon: <CheckBoxIcon sx={{ color }} fontSize={size} />,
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
  'Cancel',
  "MenuOpenIcon",
  'OpenInNew',
  'AccountCircle',
  'ListAltIcon',
  "DragIndicatorIcon",
  "LaunchIcon",
  "CheckBoxOutlineBlankIcon",
  "CheckBoxIcon",

] as const;
