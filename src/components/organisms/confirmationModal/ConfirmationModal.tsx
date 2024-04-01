'use client'
import { Button, ButtonProps } from "@/components/atoms/button";
import { Icon, IconType, IconProps } from "@/components/atoms/icon";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { Modal } from "@/components/molecules/modal";
import React from 'react';

export type Info = {
  icon: IconType
  text: string
  color: IconProps['color']
}

export type Input = {
  label: string
  placeholder: string
  value: string
  setValue: (value: string) => void
  cols?: number
}

export interface ConfirmationModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  prompt: string
  actions: ButtonProps[]
  content?: React.ReactNode
  info?: Info
  input?: Input
}
export function ConfirmationModal(props: ConfirmationModalProps) {

  return (
    <Modal
      open={props.open}
      size="sm"
      setOpen={props.setOpen}
    >
      <div className="w-full h-full flex justify-center items-center ">
        <div className="w-full h-full flex flex-col justify-evenly items-center">
          <Text text={props.prompt} variant='h6' />
          {
            props.content && (
              <div>
                {props.content}
              </div>
            )
          }
          {
            props.input && (
              <div className="flex gap-4 w-full">
                <TextInput fullWidth label={props.input.label} variant="outlined" value={props.input.value} isValid={true} setValue={props.input.setValue} placeholder={props.input.placeholder} />
              </div>
            )
          }
          {
            props.info && (
              <div className="flex gap-4 w-full">
                <Icon color={props.info.color} icon={props.info.icon} />
                <Text text={props.info.text} variant='body1' />
              </div>
            )
          }
          <div className="flex gap-4 w-full">
            {
              props.actions && props.actions.map((action, index) => (<Button fullWidth key={index} {...action} onClick={action.onClick} />))
            }
          </div>
        </div>
      </div>
    </Modal>
  )
}
