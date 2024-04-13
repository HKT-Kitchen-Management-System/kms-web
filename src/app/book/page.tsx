"use client"
import { Button } from "@/components/atoms/button";
import Calendar from "@/components/atoms/calendar/Calendar";
import { Image } from "@/components/atoms/image/Image";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import TimeInput from "@/components/atoms/timePicker/TimeInput";
import { useStyles } from "./styles";
import { useOrder } from "./useOrder";
import * as React from 'react';
import { FormControl } from '@mui/base/FormControl';
import { FormHelperText, Select, InputLabel, FormLabel, MenuItem } from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';
import { Services } from "@/services";
import { Input, inputClasses } from '@mui/base/Input';

export default function Page() {
  const order = useOrder()
  const $styles = useStyles(order.isMobile, order.windowSize)
  if (!order.pageLoaded) return (<div>Loading...</div>)

  function sendConfirmationEmail(order: any) {
    const type = 'confirmation';
    // @ts-ignore
      fetch('/api/send', {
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
        type: type,
      }),
    });
  }


  async function submitOrder() {
    order.submit();
    sendConfirmationEmail(order);
  }

  if (order.success) {
    return (
      <div style={$styles.root}>
        <div style={$styles.headerContainer}>
          <Image image='hktLogo' alt="Her Kitchen Table Logo" size='lg' />
        </div>

        <div style={$styles.titleImageContainer}>
          <Image image='hktLogo' alt="Her Kitchen Table Logo" size={order.imageSize} />
        </div>
        <div className="w-screen h-screen flex flex-col justify-center items-center">
          <Text align={'center'} color={'white'} text="Thank you for your order!" variant={order.titleVariant} />
          <Text align={'center'} color={'white'} text="We will get back to you in 3-5 business days." variant={order.titleVariant} />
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
            <FormControl error defaultValue="">
              <TextInput fullWidth label="Name" value={order.name} setValue={order.setName} variant="outlined" isValid={order.isNameValid} placeholder="Enter your name." required={true} helperText="Please give a valid name *" />
            </FormControl>
            <FormControl error>
              <TextInput fullWidth type="email" label="Email" value={order.email} setValue={order.setEmail} variant="outlined" isValid={order.isEmailValid} filled={order.isEmailValid} placeholder="Enter your email." aria-describedby="component-error-text" required={true} helperText="Please give a valid email. *" />
            </FormControl>
            <FormControl error>
              <TextInput fullWidth type="eventDescription" label="Event Name and/or Type Catering For" value={order.eventDescription} setValue={order.setEventDescription} variant="outlined" isValid={order.isEventDescriptionValid} filled={order.isEventDescriptionValid} placeholder="Enter in either the event name, type or both" aria-describedby="component-error-text" required={true} helperText="Please give an event name/type *" />
            </FormControl>
            <FormControl error>
              {/* <Select error fullWidth value={order.cu} variant="outlined" defaultValue="test" required={true}> */}
                <TextInput fullWidth type="cuisine" label="Cusine Selection" value={order.cuisine} setValue={order.setCuisine} variant="outlined" isValid={order.isCuisineValid} placeholder="EG Fillipino, Turkish." aria-describedby="component-error-text" required={true} helperText="Please give a cuisine *" />
            </FormControl>
            <FormControl>
              <FormLabel error={order.mealTimeCat ? false : true} id="meal-time-cat-label">Meal Time Category</FormLabel>
              <Select error={order.mealTimeCat ? false : true} required fullWidth id="meal-time-cat" labelId="meal-time-cat-label" onChange={order.handleSelect} value={order.mealTimeCat} variant="outlined" >
                <MenuItem value="">
                  <em>Please Select...</em>
                </MenuItem>
                <MenuItem value={"lunch"}>Lunch</MenuItem>
              </Select>
            </FormControl>
            <TextInput fullWidth type='number' label="Estimated Quantity of People" value={order.quantity} setValue={order.setQuantity} variant="outlined" isValid={order.isQuantityValid} required placeholder="Enter the quantity." helperText="Please enter in at least 20 *" />
          </div>
          <div style={$styles.topRightContainer}>
            <FormControl error>
              <TimeInput fullWidth value={order.time} setValue={order.setTime} minTime={order.minStart} maxTime={order.maxStart} required={true} label="Delivery Time" />
            </FormControl>
            <FormControl>
              <InputLabel style={order.date === null ? $styles.submitButtonHelperText : $styles.titleWrapper}>Delivery Date</InputLabel>
              <div style={order.date === null ? $styles.errorBorder : $styles.normalBorder}>
                <Calendar value={order.date} setValue={order.setDate} minDate={order.beforeDate} />
              </div>
              <FormHelperText error>{order.date === null ? "Please enter a delivery date *" : ""}</FormHelperText>
            </FormControl>
          </div>
        </div>
        <div style={$styles.bottomContainer}>
          
        <TextInput fullWidth label="Dietary Requirements" multiline rows={3} maxRows={3} value={order.dietaryRequirements} setValue={order.setDietaryRequirements} variant="outlined" isValid={order.isDietaryRequirementsValid} placeholder="Enter your dietary requirements." />
          <TextInput fullWidth multiline rows={3} maxRows={3} type="Message" label="Message" value={order.message} setValue={order.setMessage} variant="outlined" isValid={order.isMessageValid} placeholder="Enter your message." />
          <p>{`${order.message.length}/1000`} Characters allowed</p>
          <div style={$styles.submitButtonContainer}>
            <div style={$styles.submitButton}>
              <Button disabled={order.loading || !order.canSubmit} fullWidth loading={order.loading} text="Submit" onClick={submitOrder} />
            </div>
          </div>
            <div style={$styles.submitButtonHelperText}>
              <p>{order.loading || !order.canSubmit ? "Please fill in the required fields with valid information *" : ""}</p>
            </div>
        </div>
      </div>
    </div>
  );
}
