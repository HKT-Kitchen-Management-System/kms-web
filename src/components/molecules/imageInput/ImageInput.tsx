'use client'
import React, { } from 'react';
import { Image } from '../../atoms/image/Image';
import { UploadButton } from '@/utils/uploadthing';
import { ToolTip } from '../toolTip';
import { ButtonWrapper } from '@/components/atoms/buttonWrapper';
import { Services } from '@/services';

export interface ImageInputProps {
  setImage: (img: string) => void
  image: string
  id: string
}

export function ImageInput(props: ImageInputProps) {
  function handleImageChange() {
    (async () => {
      try {
        await Services.Image.deleteImage(props.image)
        props.setImage('')
      } catch (error) {
        console.log("ERROR DELETING IMAGE")
        console.log(error)
      }
    })()
  }
  return (
    <div className='flex flex-col justify-center items-center p-8'>
      {props.image && (
        <ButtonWrapper onClick={handleImageChange}>
          <ToolTip text={['Click image to change']} idNoSpaces='ImageInput'>
            <Image alt='' fill url={props.image} placeholder='placeholderAvatar' size="huge" />
          </ToolTip>
        </ButtonWrapper>
      )}
      {!props.image && <Image alt='' fill image="addPicture" size="huge" />}
      {
        !props.image &&
        <UploadButton
          endpoint="imageUploader"
          className="ut-button:bg-teal ut-uploading:opacity-50 outline-none"
          onClientUploadComplete={(res) => {
            props.setImage(res[0].url)
          }}
          onUploadError={(error: Error) => {
            // Do something with the error.
            alert(`ERROR! ${error.message}`);
          }}
        />
      }
    </div>
  )
}
