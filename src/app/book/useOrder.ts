"use client"
import { ImageProps } from "@/components/atoms/image/Image";
import { useRouter } from 'next/navigation'
import { TextProps } from "@/components/atoms/text";
import { Services } from "@/services";
import { useWindowSize } from "@uidotdev/usehooks";
import dayjs, { Dayjs } from "dayjs";
import { useEffect, useMemo, useState } from "react";
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import Select, { SelectChangeEvent } from '@mui/material/Select';


function validateName(input: string): boolean {
  // Allow letters, spaces, dashes, accented characters, and apostrophes in the name
  const regex = /^[A-Za-z\u00C0-\u017F'-]+([ -][A-Za-z\u00C0-\u017F'-]+)*[ ]?$/

  // Check if the last character is a letter or if the input ends with a space
  const regexIsLastCharALetter = /^[A-Za-z\u00C0-\u017F']+$/;
  const isLastCharValid = regexIsLastCharALetter.test(input.slice(-1)) || input.endsWith(" ");

  // Test the entire input against the regex and check the last character
  return regex.test(input) && isLastCharValid;
}

function validateTime(input: Dayjs | null): boolean {
  return !(input === null ||
    input.hour() > maxStart.hour() ||
    input.hour() < minStart.hour())
}

function validateEmail(input: string): boolean {
  const emailSchema = z.string().email();
  return emailSchema.safeParse(input).success;
}

function validateQuantity(input: string): boolean {
  if (input.includes('.')) return false;
  const int = parseInt(input);
  if (isNaN(int)) return false;
  if (int < 20) return false;
  return /^[1-9]\d*$/.test(input);
}

function validateRequiredTextbox(input: string): boolean {
  if (input.length === 0) return false;
  return input.length <= 1000;
}

function validateTextbox(input: string): boolean {
  return input.length <= 1000;
}

interface HandleResizeParams {
  setTitleVariant: (variant: TextProps['variant']) => void;
  setIsMobile: (isMobile: boolean) => void;
  setImageSize: (size: ImageProps['size']) => void;
}

function handleResize(params: HandleResizeParams) {
  params.setIsMobile(window.innerWidth <= 1312); // Adjust breakpoint according to your needs
  if (window.innerWidth <= 728) {
    params.setTitleVariant('h3');
  }

  if (window.innerWidth < 622) {
    params.setTitleVariant('h4');
    params.setImageSize('normal')
  }
  if (window.innerWidth < 431) {
    params.setTitleVariant('h5');
  }
}
const minStart = dayjs().set('hour', 8).set('minute', 30).startOf('minute');
const maxStart = dayjs().set('hour', 21).startOf('hour');
const beforeDate = dayjs().add(14, 'day');

export function useOrder() {
  const [imageSize, setImageSize] = useState<ImageProps['size']>('lg');
  const [firstSubmit, setFirstSubmit] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventDescription, setEventDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [dietaryRequirements, setDietaryRequirements] = useState("");
  const [message, setMessage] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [mealTimeCat, setMealTimeCat] = useState("");
  const [date, setDate] = useState<Dayjs | null>(null);
  const [time, setTime] = useState<Dayjs | null>(null);
  const isTimeValid = useMemo(() => { return validateTime(time) }, [time])
  const isNameValid = useMemo(() => { return validateName(name) }, [name])
  const isEmailValid = useMemo(() => { return validateEmail(email) }, [email])
  const isQuantityValid = useMemo(() => { return validateQuantity(quantity) }, [quantity])
  const isLocationValid = useMemo(() => { return validateRequiredTextbox(location) }, [location])
  const isDietaryRequirementsValid = useMemo(() => { return validateTextbox(dietaryRequirements) }, [dietaryRequirements])
  const isEventDescriptionValid = useMemo(() => { return validateRequiredTextbox(eventDescription) }, [eventDescription])
  const isMessageValid = useMemo(() => { return validateTextbox(message) }, [message])
  const isCuisineValid = useMemo(() => { return validateRequiredTextbox(cuisine) }, [cuisine])
  const isMealCatValid = useMemo(() => { return validateRequiredTextbox(mealTimeCat) }, [mealTimeCat])
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const windowSize = useWindowSize();
  useEffect(() => {
    handleResize({ setTitleVariant, setIsMobile, setImageSize });
  }, [windowSize])
  const [titleVariant, setTitleVariant] = useState<TextProps['variant']>('h2');
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const [pageLoaded, setPageLoaded] = useState(false);
  useEffect(() => {
    setPageLoaded(true);
  }, [])

  function reset() {
    setName("");
    setEmail("");
    setQuantity('');
    setLocation('');
    setDietaryRequirements("");
    setEventDescription("");
    setMessage("");
    setMealTimeCat("");
    setCuisine("");
    setDate(null);
    setTime(null);
  }

  const handleSelect = (event: SelectChangeEvent) => {
    setMealTimeCat(event.target.value as string);
  };

  const request: Prisma.RequestCreateNestedOneWithoutOrderInput['create'] = useMemo(() => {
    const request: Prisma.RequestCreateNestedOneWithoutOrderInput['create'] = { type: 'ORDER', status: 'PENDING' }
    return request
  }, [])

  const dateTime: Dayjs | null = useMemo(() => {
    if (!date) return null;
    return time ? date.add(time.hour(), 'hour').add(time.minute(), 'minute') : date;
  }, [date, time])

  const orderValid = useMemo(() => {
    if (!dateTime) return false;
    const order: Prisma.OrderCreateInput = {
      numberOfPeople: parseInt(quantity),
      status: 'NEW',
      customer: { create: { name, email } },
      event: { create: { type: 'ORDER', start: dateTime?.toDate() } },
      message: message,
      preferedCuisine: cuisine,
      mealTimeCategory: mealTimeCat,
      dietaryRequirements,
      eventDescription,
      request: { create: request },
      location,
    }
    const orderSchema = z.object({
      numberOfPeople: z.number(),
      status: z.literal('NEW'),
      customer: z.object({
        create: z.object({
          name: z.string(),
          email: z.string()
        })
      }),
      event: z.object({
        create: z.object({
          type: z.literal('ORDER'),
          start: z.date()
        })
      }),
      message: z.string(),
      dietaryRequirements: z.string(),
      request: z.object({
        create: z.object({
          type: z.literal('ORDER'),
          status: z.literal('PENDING')
        })
      })
    })
    const result = orderSchema.safeParse(order);
    if (result.success) {
      return true;
    } else {
      console.log(result.error);
      console.log(order);
    }
  }, [message, dietaryRequirements, request, location, quantity, dateTime, email, name, eventDescription, cuisine, mealTimeCat])

  const canSubmit = useMemo(() => {
    if (!dateTime) return false;
    if (!time) return false;
    if (!isNameValid || !isTimeValid || !isEmailValid || !isLocationValid || !isQuantityValid || !isMealCatValid || !isCuisineValid || !isDietaryRequirementsValid || !isMessageValid || !orderValid || !isEventDescriptionValid) return false;
    return true;
  }, [isTimeValid, dateTime, isDietaryRequirementsValid, isLocationValid, isEmailValid, isMealCatValid, isCuisineValid, isMessageValid, isNameValid, orderValid, isQuantityValid, time, isEventDescriptionValid])

  function submit() {
    (async () => {
      try {
        setLoading(true);
        if (!canSubmit) throw new Error("canSubmit is false");
        if (!dateTime) return false;
        console.log(mealTimeCat)
        const tMinus3Hours = dateTime.subtract(3, 'hour');
        console.log(tMinus3Hours.toDate());
        const order: Prisma.OrderCreateInput = {
          numberOfPeople: parseInt(quantity),
          status: 'NEW',
          customer: { create: { name, email } },
          event: { create: { type: 'ORDER', start: dateTime?.toDate() } },
          message: message,
          preferedCuisine: cuisine,
          cookStartTime: tMinus3Hours.toDate(),
          cookEndTime: dateTime.toDate(),
          mealTimeCategory: mealTimeCat,
          dietaryRequirements,
          eventDescription,
          request: { create: request },
          location: location,
        }
        if (!orderValid) {
          console.log(order);
          throw new Error("Order is not valid");
        }
        if (!canSubmit) throw new Error("canSubmit is false");
        if (!order) throw new Error("Order is null or undefined");
        await Services.Order.addOrder(order);
        setSuccess(true);
        reset();
      } catch (error) {
        console.log("Failed to submit order", error);
        alert("Failed to submit order");
      } finally {
        setLoading(false);
      }

    })();
  }

  return {
    name,
    submit,
    setName,
    email,
    setEmail,
    location,
    quantity,
    setLocation,
    setQuantity,
    dietaryRequirements,
    eventDescription,
    setDietaryRequirements,
    message,
    cuisine,
    mealTimeCat,
    setMessage,
    setCuisine,
    setMealTimeCat,
    date,
    setDate,
    isNameValid,
    isEmailValid,
    isQuantityValid,
    isLocationValid,
    isDietaryRequirementsValid,
    isEventDescriptionValid,
    isMessageValid,
    isCuisineValid,
    isMealCatValid,
    isDateValid: true,
    isTimeValid,
    time,
    setTime,
    isMobile,
    setTitleVariant,
    setEventDescription,
    titleVariant,
    setLoading,
    setIsMobile,
    windowSize,
    imageSize,
    loading,
    canSubmit,
    success,
    pageLoaded,
    beforeDate,
    maxStart,
    minStart,
    handleSelect,
    firstSubmit,
    setFirstSubmit
  }
}
