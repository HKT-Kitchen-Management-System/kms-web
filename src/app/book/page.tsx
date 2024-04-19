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
              <TextInput fullWidth label="Name - REQUIRED *" value={order.name} setValue={order.setName} variant="outlined" isValid={isRequiredFieldValid(order.isNameValid, order.firstSubmit, order.name)} placeholder="Enter your name." required={true} />
              {!isRequiredFieldValid(order.isNameValid, order.firstSubmit, order.name) ? <FormHelperText error>Please give a valid name *</FormHelperText> : <FormHelperText>Your Full Name</FormHelperText>}
            </FormControl>
            <FormControl>
              <TextInput fullWidth type="email" label="Email - REQUIRED *" value={order.email} setValue={order.setEmail} variant="outlined" isValid={isNonCheckedFieldValid(order.isEmailValid, order.firstSubmit)} filled={order.isEmailValid} placeholder="Enter your email." aria-describedby="component-error-text" required={true} />
              {!isNonCheckedFieldValid(order.isEmailValid, order.firstSubmit) ? <FormHelperText error>Please give a valid email *</FormHelperText> : <FormHelperText>Your email, this will be used for updates</FormHelperText>}
            </FormControl>
            <FormControl>
              <TextInput fullWidth type="eventDescription" label="Event Name and/or Type Catering For - REQUIRED *" value={order.eventDescription} setValue={order.setEventDescription} variant="outlined" isValid={isRequiredFieldValid(order.isEventDescriptionValid, order.firstSubmit, order.eventDescription)} filled={order.isEventDescriptionValid} placeholder="Enter in either the event name, type or both" aria-describedby="component-error-text" required={true} />
              {!isRequiredFieldValid(order.isEventDescriptionValid, order.firstSubmit, order.eventDescription) ? <FormHelperText error>Please give a valid event *</FormHelperText> : <FormHelperText>The event name/type we are catering for</FormHelperText>}
            </FormControl>
            <FormControl>
              {/* <Select error fullWidth value={order.cu} variant="outlined" defaultValue="test" required={true}> */}
              <TextInput fullWidth type="cuisine" label="Cuisine Selection - REQUIRED *" value={order.cuisine} setValue={order.setCuisine} variant="outlined" isValid={isRequiredFieldValid(order.isCuisineValid, order.firstSubmit, order.cuisine)} placeholder="EG Any, Fillipino, Turkish." aria-describedby="component-error-text" required={true} />
              {!isRequiredFieldValid(order.isCuisineValid, order.firstSubmit, order.cuisine) ? <FormHelperText error>Please give a valid cuisine *</FormHelperText> : <FormHelperText>The preferred cuisine/s</FormHelperText>}
            </FormControl>
            <FormControl>
              <FormLabel error={!isRequiredSelectValid(order.isMealCatValid, order.firstSubmit)} id="meal-time-cat-label">Meal Time - REQUIRED *</FormLabel>
              <Select error={!isRequiredSelectValid(order.isMealCatValid, order.firstSubmit)} required fullWidth id="meal-time-cat" labelId="meal-time-cat-label" onChange={order.handleSelect} value={order.mealTimeCat} variant="outlined" >
                <MenuItem value="">
                  <em>Please Select...</em>
                </MenuItem>
                <MenuItem value={"Breakfast"}>Breakfast</MenuItem>
                <MenuItem value={"Lunch"}>Lunch</MenuItem>
                <MenuItem value={"Dinner"}>Dinner</MenuItem>
                <MenuItem value={"Morning Tea"}>Morning Tea</MenuItem>
                <MenuItem value={"Afternoon Tea"}>Afternoon Tea</MenuItem>
                <MenuItem value={"Other"}>Other</MenuItem>
              </Select>
              {!isRequiredFieldValid(order.isMealCatValid, order.firstSubmit, order.mealTimeCat) ? <FormHelperText error>Please select an option *</FormHelperText> : <FormHelperText>The time of meal</FormHelperText>}
            </FormControl>
            <FormControl>
              <TextInput fullWidth type='number' label="Estimated Quantity of People - REQUIRED *" value={order.quantity} setValue={order.setQuantity} variant="outlined" isValid={order.isQuantityValid || (order.firstSubmit && order.quantity !== '0')} required placeholder="Enter the quantity." />
              {!(order.isQuantityValid || (order.firstSubmit && order.quantity !== '0')) ? <FormHelperText error>Please enter in a number greater than 20 *</FormHelperText> : <FormHelperText>The amount of people being catered for (Minimum order quantity is 20 people)</FormHelperText>}
            </FormControl>
          </div>
          <div style={$styles.topRightContainer}>
            <FormControl className={`w-full`}>
              <TimeInput fullWidth value={order.time} setValue={order.setTime} isValid={isNonCheckedFieldValid(order.isTimeValid, order.firstSubmit)} minTime={order.minStart} maxTime={order.maxStart} required={true} label="Delivery Time - REQUIRED *" />
              {!isNonCheckedFieldValid(order.isTimeValid, order.firstSubmit) ? <FormHelperText error>Please select a time between 8:30AM to 9:00PM *</FormHelperText> : <FormHelperText>The time of when the food is delivered, which must be between 8:30AM and 9:00PM</FormHelperText>}
            </FormControl>
            <FormControl className={`content-center`}>
              <InputLabel error={!isRequiredSelectValid((order.date !== null), order.firstSubmit)}>Delivery Date - REQUIRED *</InputLabel>
              <div style={!isRequiredSelectValid((order.date !== null), order.firstSubmit) ? $styles.errorBorder : $styles.normalBorder}>
                <Calendar value={order.date} setValue={order.setDate} minDate={order.beforeDate} />
              </div>
              <div >
                {!isNonCheckedFieldValid((order.date !== null), order.firstSubmit) ? <FormHelperText error>Please select a date *</FormHelperText> : <FormHelperText><Text text={'The date of when the food is delivered - MUST BE 14 CALANDER DAYS FROM TODAY'} variant={'body2'} /></FormHelperText>}
              </div>
            </FormControl>
            <FormControl className={`w-full`}>
              <TextInput fullWidth type="location" label="Delivery Address - REQUIRED *" value={order.location} setValue={order.setLocation} variant="outlined" isValid={isRequiredFieldValid(order.isLocationValid, order.firstSubmit, order.location)} placeholder="22 Your address, 2600 ACT" aria-describedby="component-error-text" required={true} />
              {!isRequiredFieldValid(order.isLocationValid, order.firstSubmit, order.location) ? <FormHelperText error>Please give a valid location *</FormHelperText> : <FormHelperText>The delivery location</FormHelperText>}
            </FormControl>
          </div>
        </div>
        <div style={$styles.bottomContainer}>

          <TextInput fullWidth label="Dietary Requirements" multiline rows={3} maxRows={3} value={order.dietaryRequirements} setValue={order.setDietaryRequirements} variant="outlined" isValid={order.isDietaryRequirementsValid} placeholder="Enter your dietary requirements." />
          <p>{`${order.dietaryRequirements.length}/1000`} Characters allowed</p>
          <TextInput fullWidth multiline rows={3} maxRows={3} type="Message" label="Message" value={order.message} setValue={order.setMessage} variant="outlined" isValid={order.isMessageValid} placeholder="Enter your message." />
          <p>{`${order.message.length}/1000`} Characters allowed</p>
          <div style={$styles.submitButtonContainer}>
            <div style={$styles.submitButton}>
              <Button fullWidth loading={order.loading} text="Submit" onClick={submitOrder} />
            </div>
          </div>
          <div style={$styles.submitButtonHelperText}>
            <p>{(order.loading || !order.canSubmit) && !order.firstSubmit ? "Please fill in the required fields with valid information *" : ""}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
