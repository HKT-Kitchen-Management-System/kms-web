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
import { isNonCheckedFieldValid, isRequiredFieldValid, isRequiredSelectValid } from '@/utils/validation'
import { SignInButton, UserButton, SignedIn, SignedOut, } from "@clerk/nextjs";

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
    order.setFirstSubmit(false)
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
            <FormControl>
              <TextInput fullWidth label="Name *" value={order.name} setValue={order.setName} variant="outlined" isValid={isRequiredFieldValid(order.isNameValid, order.firstSubmit, order.name)} placeholder="Name" required={true} />
              {!isRequiredFieldValid(order.isNameValid, order.firstSubmit, order.name) ? <FormHelperText error>Please provide a valid name.</FormHelperText> : <FormHelperText>Please provide your full name for reference.</FormHelperText>}
            </FormControl>
            <FormControl>
              <TextInput fullWidth type="email" label="Email *" value={order.email} setValue={order.setEmail} variant="outlined" isValid={isNonCheckedFieldValid(order.isEmailValid, order.firstSubmit)} filled={order.isEmailValid} placeholder="Email" aria-describedby="component-error-text" required={true} />
              {!isNonCheckedFieldValid(order.isEmailValid, order.firstSubmit) ? <FormHelperText error>Please provide a valid email address.</FormHelperText> : <FormHelperText>Enter your email address so that we can contact you regarding your catering order.</FormHelperText>}
            </FormControl>
            <FormControl>
              <TextInput fullWidth type="eventDescription" label="Event Name *" value={order.eventDescription} setValue={order.setEventDescription} variant="outlined" isValid={isRequiredFieldValid(order.isEventDescriptionValid, order.firstSubmit, order.eventDescription)} filled={order.isEventDescriptionValid} placeholder="Event Name" aria-describedby="component-error-text" required={true} />
              {!isRequiredFieldValid(order.isEventDescriptionValid, order.firstSubmit, order.eventDescription) ? <FormHelperText error>Please provide a valid event name.</FormHelperText> : <FormHelperText>Specify the name of your event or occasion</FormHelperText>}
            </FormControl>
            <FormControl>
              <TextInput fullWidth type="cuisine" label="Cuisine Selection *" value={order.cuisine} setValue={order.setCuisine} variant="outlined" isValid={isRequiredFieldValid(order.isCuisineValid, order.firstSubmit, order.cuisine)} placeholder="Please list any preferred cuisines (e.g., Filipino, Any) for your event" aria-describedby="component-error-text" required={true} />
              {!isRequiredFieldValid(order.isCuisineValid, order.firstSubmit, order.cuisine) ? <FormHelperText error>Please provide a valid cuisine preference.</FormHelperText> : <FormHelperText>Please indicate any specific cuisines you would like us to consider for your event. </FormHelperText>}
            </FormControl>
            <FormControl>
              <FormLabel error={!isRequiredSelectValid(order.isMealCatValid, order.firstSubmit)} id="meal-time-cat-label">Meal Type *</FormLabel>
              <Select error={!isRequiredSelectValid(order.isMealCatValid, order.firstSubmit)} required fullWidth id="meal-time-cat" labelId="meal-time-cat-label" onChange={order.handleSelect} value={order.mealTimeCat} variant="outlined" >
                <MenuItem value="">
                  <em>Please Select...</em>
                </MenuItem>
                <MenuItem value={"Breakfast"}>Breakfast</MenuItem>
                <MenuItem value={"Morning Tea"}>Morning Tea</MenuItem>
                <MenuItem value={"Lunch"}>Lunch</MenuItem>
                <MenuItem value={"Afternoon Tea"}>Afternoon Tea</MenuItem>
                <MenuItem value={"Dinner"}>Dinner</MenuItem>
                <MenuItem value={"Other"}>Other</MenuItem>
              </Select>
              {!isRequiredFieldValid(order.isMealCatValid, order.firstSubmit, order.mealTimeCat) ? <FormHelperText error>Please select a meal type.</FormHelperText> : <FormHelperText>Please specify the meal type you would like us to cater for.</FormHelperText>}
            </FormControl>
            <FormControl>
              <TextInput fullWidth type='number' label="Quantity of People *" value={order.quantity} setValue={order.setQuantity} variant="outlined" isValid={order.isQuantityValid || (order.firstSubmit && order.quantity !== '0')} required placeholder="Quantity of People" />
              {!(order.isQuantityValid || (order.firstSubmit && order.quantity !== '0')) ? <FormHelperText error>Please ensure the estimated quantity of people is at least 20.</FormHelperText> : <FormHelperText>Provide an estimate of the number of people that will be expected at your event (minimum 20).</FormHelperText>}
            </FormControl>
          </div>

          <div style={$styles.topRightContainer}>
            <FormControl className={`w-full`}>
              <TimeInput fullWidth value={order.time} setValue={order.setTime} isValid={isNonCheckedFieldValid(order.isTimeValid, order.firstSubmit)} minTime={order.minStart} maxTime={order.maxStart} required={true} label="Delivery Time *" />
              {!isNonCheckedFieldValid(order.isTimeValid, order.firstSubmit) ? <FormHelperText error>Please select a time between 8:30AM to 9:00PM.</FormHelperText> : <FormHelperText>Please specify your desired delivery time between our business hours of 8:30am to 9pm.</FormHelperText>}
            </FormControl>
            <FormControl className={`content-center`}>
              <InputLabel error={!isRequiredSelectValid((order.date !== null), order.firstSubmit)}>Delivery Date *</InputLabel>
              <div style={!isRequiredSelectValid((order.date !== null), order.firstSubmit) ? $styles.errorBorder : $styles.normalBorder}>
                <Calendar value={order.date} setValue={order.setDate} minDate={order.beforeDate} />
              </div>
              <div >
                {!isNonCheckedFieldValid((order.date !== null), order.firstSubmit) ? <FormHelperText error>Please select a date.</FormHelperText> : <FormHelperText><Text text={'Please note that we only accept catering orders with a minimum lead time of 14 days.'} variant={'body2'} /></FormHelperText>}
              </div>
            </FormControl>
            <FormControl className={`w-full`}>
              <TextInput fullWidth type="location" label="Delivery Address *" value={order.location} setValue={order.setLocation} variant="outlined" isValid={isRequiredFieldValid(order.isLocationValid, order.firstSubmit, order.location)} placeholder="1 Main St, Canberra ACT 2601" aria-describedby="component-error-text" required={true} />
              {!isRequiredFieldValid(order.isLocationValid, order.firstSubmit, order.location) ? <FormHelperText error>Please provide a valid location.</FormHelperText> : <FormHelperText>Please include any relevant details such as venue name or room number.</FormHelperText>}
            </FormControl>
          </div>
        </div>
        <div style={$styles.bottomContainer}>

          <FormControl>
            <TextInput fullWidth label="Dietary Requirements" multiline rows={3} maxRows={3} value={order.dietaryRequirements} setValue={order.setDietaryRequirements} variant="outlined" isValid={order.isDietaryRequirementsValid} placeholder="Please provide any dietary requirements for your event." />
            <FormHelperText>{`${order.dietaryRequirements.length}/1000`}</FormHelperText>
          </FormControl>
          <FormControl>
            <TextInput fullWidth multiline rows={3} maxRows={3} type="Message" label="Message" value={order.message} setValue={order.setMessage} variant="outlined" isValid={order.isMessageValid} placeholder="Please feel free to include any additional details or special requests regarding your catering order." />
            <FormHelperText>{`${order.message.length}/1000`}</FormHelperText>
          </FormControl>
          <div style={$styles.submitButtonContainer}>
            <div style={$styles.submitButton}>
              <Button fullWidth loading={order.loading} text="Submit" type='tertiary' bold fullHeight onClick={submitOrder} />
            </div>
          </div>
          <div style={$styles.submitButtonHelperText}>
            <Text text={(order.loading || !order.canSubmit) && !order.firstSubmit ? "* Please fill in the required fields with valid information" : "* indicates required fields"} variant={'body3'} />
          </div>
        </div>
      </div>
      <div style={$styles.signin}>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <Text color={'white'} text="Are you a coordinator or meal artist?" variant={'body1'} />
          <SignInButton afterSignInUrl='/' />
        </SignedOut>
      </div>
    </div>
  );
}
