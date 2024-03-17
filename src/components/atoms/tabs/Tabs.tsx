"use client"
import React from 'react'
import { useStyles } from "./styles";
import { Text, TextProps } from '../text';
import { ButtonWrapper } from '../buttonWrapper';

// a tab content is a mappping of a tab label to the content of the tab as a react node
export interface TabsProps {
  textColor?: TextProps['color'];
  tabs: Record<string, React.ReactNode>;
  labelSize?: TextProps['variant'];
}

export function Tabs(props: TabsProps) {
  const [activeTab, setActiveTab] = React.useState<string>(Object.keys(props.tabs)[0]);
  const $styles = useStyles(props)

  return (
    <div style={$styles.root}>
      <div style={$styles.labelsContainer}>
        {Object.keys(props.tabs).map((tab, index) => (
          <div style={index == 0 ? $styles.leftLabelContainer : index == Object.keys(props.tabs).length - 1 ? $styles.rightLabelContainer : $styles.middleLabelContainer}>
            <ButtonWrapper onClick={() => setActiveTab(tab)} key={tab} disabled={activeTab === tab}>
              <Text key={`${index} ${tab}`} text={`${tab}`} variant={props.labelSize} color={props.textColor} />
            </ButtonWrapper>
          </div>
        ))}
      </div>
      <div style={$styles.contentContainer}>
        {props.tabs[activeTab]}
      </div>
    </div>
  );
}
