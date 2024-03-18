"use client"
import React from 'react'
import { useStyles } from "./styles";
import { Text, TextProps } from '../text';
import MuiTabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      style={{ width: '100%', height: '100%' }}
      {...other}
    >
      {children}
    </div>
  );
}
export interface TabsProps {
  textColor?: TextProps['color'];
  tabs: Record<string, React.ReactNode>;
  labelSize?: TextProps['variant'];
}

export function Tabs(props: TabsProps) {
  const $styles = useStyles(props)
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div style={$styles.root}>
      <MuiTabs value={value} onChange={handleChange} aria-label="basic tabs example">
        {Object.keys(props.tabs).map((tab, index) => (
          <Tab key={`${tab} ${index}`} label={tab} />
        ))}
      </MuiTabs>
      {
        Object.keys(props.tabs).map((tab, index) => (
          // <Tab label={tab} />
          <CustomTabPanel key={`${index}`} value={value} index={index}>
            <div style={$styles.contentContainer}>
              {props.tabs[tab]}
            </div>
          </CustomTabPanel>
        ))
      }
    </div>
  )
}
