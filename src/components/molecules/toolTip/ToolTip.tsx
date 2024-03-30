'use client'
import { Icon } from "@/components/atoms/icon";
import { useStyles } from "./styles";
import { colors } from "@/theme";
import { Tooltip } from 'react-tooltip'
import { Text } from "@/components/atoms/text";

export interface ToolTipProps {
  children: React.ReactNode
  text: string[]
}

export function ToolTip(props: ToolTipProps) {
  return (
    <div className="relative w-fit">
      <div>
        {props.children}
      </div>
      <div className="absolute top-0 right-0">
        <div
          className={'my-anchor-element'}
          style={{
            transform: 'translateX(47%) translateY(-47%)',
            backgroundColor: 'white',
            borderRadius: '50%',
            padding: '0px',
          }}>
          <Tooltip
            border={`2px solid ${colors.teal}`}
            opacity={1}
            variant="light"
            id="my-tooltip-inline"
            anchorSelect=".my-anchor-element"
            place="top"
            className={'bg-white'}
            style={{ borderRadius: '8px' }}
          >
            {props.text.map((text, index) => (
              <Text text={text} variant="body1" key={index} />
            ))}
          </Tooltip>
          <Icon icon="HelpIcon" color={colors.teal} />
        </div>
      </div>
    </div>
  )
}
