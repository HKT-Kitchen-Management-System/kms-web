'use client'
import { Icon } from "@/components/atoms/icon";
import { colors } from "@/theme";
import { Tooltip } from 'react-tooltip'
import { Text } from "@/components/atoms/text";

export interface ToolTipProps {
  children: React.ReactNode
  text: string[]
  fullWidth?: boolean
  disabled?: boolean
  fullHeight?: boolean
  id: string
}

export function ToolTip(props: ToolTipProps) {
  if (props.disabled) return <>{props.children}</>
  return (
    <div className={`relative w-${props.fullWidth ? 'full' : 'fit'} ${props.fullHeight && 'h-full'}`}>
      <div className={`${props.fullHeight && 'h-full'}`}>
        {props.children}
      </div>
      <div className="absolute top-0 right-0">
        <div
          className={props.id}
          style={{
            transform: 'translateX(47%) translateY(-47%)',
            backgroundColor: 'white',
            borderRadius: '50%',
            padding: '0px',
          }}>
          <Tooltip
            variant="light"
            border={`2px solid ${colors.teal}`}
            opacity={1}
            id="my-tooltip-inline"
            anchorSelect={`.${props.id}`}
            place="left"
            style={{ borderRadius: '8px', zIndex: 1000, position: 'absolute' }}

          >
            <div className="relate z-100 bg-white">
              {props.text.map((text, index) => (
                <Text text={text} variant="body1" key={index} color={'black'} />
              ))}
            </div>
          </Tooltip>
          <Icon icon="HelpIcon" color={colors.teal} />
        </div>
      </div>
    </div>
  )
}
