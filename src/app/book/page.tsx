"use client"
import { Button } from "@/components/atoms/button";
import Calendar from "@/components/atoms/calendar/Calendar";
import { Image } from "@/components/atoms/image/Image";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import TimeInput from "@/components/atoms/timePicker/TimeInput";
import { useStyles } from "./styles";
import { useOrder } from "./useOrder";
import React from "react";
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import dayjs from 'dayjs';

export default function Page() {
  const order = useOrder()
  const $styles = useStyles(order.isMobile, order.windowSize)
  if (!order.pageLoaded) return (<div>Loading...</div>)

  async function sendConfirmationEmail() {
    // @ts-ignore
    await fetch('/api/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        name: order.name,
        email: order.email,
        date: order.date?.format('DD/MM/YYYY'),
        time: order.time?.format('h:mm a'),
        quantity: order.quantity,
        dietary_requirements: order.dietaryRequirements,
        message: order.message,
      }),
    });

  }

  async function submitOrder() {
    order.submit();
    await sendConfirmationEmail();
  }

  if (order.success) {
    return (
        <div style={$styles.root}>
          <div style={$styles.headerContainer}>
            <Image image='hktLogo' alt="Her Kitchen Table Logo" size='lg'/>
          </div>

          <div style={$styles.titleImageContainer}>
            <Image image='hktLogo' alt="Her Kitchen Table Logo" size={order.imageSize}/>
          </div>
          <div className="w-screen h-screen flex flex-col justify-center items-center">
            <Text align={'center'} color={'white'} text="Thank you for your order!" variant={order.titleVariant}/>
            <Text align={'center'} color={'white'} text="We will get back to you in 3-5 business days." variant={order.titleVariant}/>
          </div>
        </div>
    )
  }

  return (
      <div style={$styles.root}>
        <div style={$styles.headerContainer}>
          <Image image='hktLogo' alt="Her Kitchen Table Logo" size='lg' />
      </div>
      <div style={$styles.titleWrapper}>
        <div style={$styles.titleImageContainer}>
          <Image image='hktLogo' alt="Her Kitchen Table Logo" size={order.imageSize} />
        </div>
        <div style={$styles.titleContainer}>
          <Text color={'white'} fontWeight={600} text="Book Catering" variant={order.titleVariant} />
          <Text color={'white'} text="with Her Kitchen Table" variant={order.titleVariant} />
        </div>
      </div>
      <div style={$styles.formContainer}>
        <div style={$styles.topContainer}>
          <div style={$styles.topLeftContainer}>
            <FormControl error variant="standard">
            <TextInput fullWidth label="Name *" value={order.name} setValue={order.setName} variant="outlined" isValid={order.isNameValid} placeholder="Enter your name."  />
              {order.isNameValid || order.name == '' ?  null : (
                  <FormHelperText id="component-error-text">Invalid name</FormHelperText>
              )}
            </FormControl>
              <FormControl error variant="standard">
              <TextInput fullWidth type="email" label="Email *" value={order.email} setValue={order.setEmail} variant="outlined" isValid={order.isEmailValid} placeholder="Enter your email." aria-describedby="component-error-text"/>
              {order.isEmailValid || order.email == '' ?  null : (
                  <FormHelperText id="component-error-text">Invalid email address</FormHelperText>
              )}
            </FormControl>
            {/*{!order.isEmailValid && order.email !== '' && (*/}
            {/*    <Text color={'red'} variant={order.titleVariant} text="Invalid email address." />)}*/}
            <TextInput fullWidth type='number' label="Quantity of People" value={order.quantity} setValue={order.setQuantity} variant="outlined" isValid={order.isQuantityValid} placeholder="Enter the quantity." />
            <TextInput fullWidth label="Dietary Requirements" multiline rows={3} maxRows={3} value={order.dietaryRequirements} setValue={order.setDietaryRequirements} variant="outlined" isValid={order.isDietaryRequirementsValid} placeholder="Enter your dietary requirements." />
          </div>
          <div style={$styles.topRightContainer}>
            <TimeInput fullWidth value={order.time} setValue={order.setTime} />
            <Calendar value={order.date} setValue={order.setDate} />
          </div>
        </div>
        <div style={$styles.bottomContainer}>
          <TextInput fullWidth multiline rows={3} maxRows={3} type="Message" label="Message" value={order.message} setValue={order.setMessage} variant="outlined" isValid={order.isMessageValid} placeholder="Enter your message." />
          <div style={$styles.submitButtonContainer}>
            <div style={$styles.submitButton}>
              <Button disabled={order.loading || !order.canSubmit} fullWidth loading={order.loading} text="Submit" onClick={submitOrder} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
