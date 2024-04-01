"use client"
import { Icon } from '@/components/atoms/icon';
import { useStyles } from './styles'
import React, { useEffect } from 'react';
import ReactModal from 'react-modal';
import { colors } from '@/theme';

export interface ModalProps {
  children?: React.ReactNode
  open: boolean
  setOpen: (open: boolean) => void
  onAfterOpen?: () => void
  onRequestClose?: () => void
  contentLabel?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Modal(props: ModalProps) {
  const $styles = useStyles(props)
  useEffect(() => {
    ReactModal.setAppElement('body');
  }, [])
  return (
    <ReactModal
      shouldCloseOnEsc={true}
      shouldCloseOnOverlayClick={true}
      isOpen={props.open}
      onAfterOpen={props.onAfterOpen}
      onRequestClose={props.onRequestClose}
      style={$styles.modal}
      contentLabel={props.contentLabel}
    >
      <div style={$styles.header}>
        <div />
        <div style={$styles.exitButtonContainer}>
          <button style={$styles.exitButton} onClick={() => props.setOpen(false)}>
            <Icon size='large' icon='Cancel' color={colors.error['400']} />
          </button>
        </div>
      </div>
      {props.children}
    </ReactModal>
  )
}
