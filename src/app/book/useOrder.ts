"use client"
import { Schemas } from '@/types';
import type * as Types from '@/types'
import { ImageProps } from "@/components/atoms/image/Image";
import { TextProps } from "@/components/atoms/text";
import { useWindowSize } from "@/hooks";
import { Services } from "@/services";
import { Dayjs } from "dayjs";
import { useMemo, useState } from "react";
import { z } from 'zod';

function validateName(input: string): boolean {
  // Allow letters, spaces, dashes, accented characters, and apostrophes in the name
  const regex = /^[A-Za-z\u00C0-\u017F'-]+([ -][A-Za-z\u00C0-\u017F'-]+)*[ ]?$/

  // Check if the last character is a letter or if the input ends with a space
  const regexIsLastCharALetter = /^[A-Za-z\u00C0-\u017F']+$/;
  const isLastCharValid = regexIsLastCharALetter.test(input.slice(-1)) || input.endsWith(" ");

  // Test the entire input against the regex and check the last character
  return regex.test(input) && isLastCharValid;
}

function validateEmail(input: string): boolean {
  const emailSchema = z.string().email();
  return emailSchema.safeParse(input).success;
}
function validateQuantity(input: string): boolean {
  if (input.includes('.')) return false;
  const int = parseInt(input);
  if (isNaN(int)) return false;
  return /^[1-9]\d*$/.test(input);
}
function validateDietaryRequirements(input: string): boolean {
  return input.length <= 1000;
}
function validateMessage(input: string): boolean {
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

export function useOrder() {
  const [imageSize, setImageSize] = useState<ImageProps['size']>('lg');
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState('1');
  const [dietaryRequirements, setDietaryRequirements] = useState("");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState<Dayjs | null>(null);
  const [time, setTime] = useState<Dayjs | null>(null);
  const isNameValid = useMemo(() => { return validateName(name) }, [name])
  const isEmailValid = useMemo(() => { return validateEmail(email) }, [email])
  const isQuantityValid = useMemo(() => { return validateQuantity(quantity) }, [quantity])
  const isDietaryRequirementsValid = useMemo(() => { return validateDietaryRequirements(dietaryRequirements) }, [dietaryRequirements])
  const isMessageValid = useMemo(() => { return validateMessage(message) }, [message])
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const windowSize = useWindowSize({ onResize: (_width, _height) => handleResize({ setTitleVariant, setIsMobile, setImageSize }) });
  const [titleVariant, setTitleVariant] = useState<TextProps['variant']>('h2');

  const request: Types.RequestCreateOneInput['data'] = useMemo(() => {
    return { type: 'ORDER', status: 'PENDING' }
  }, [])

  const dateTime: Dayjs | null = useMemo(() => {
    if (!date) return null;
    return time ? date.add(time.hour(), 'hour').add(time.minute(), 'minute') : date;
  }, [date, time])


  const event: Types.EventCreateInputObject | null = useMemo(() => {
    if (!dateTime) return null;
    return { type: 'ORDER', start: dateTime.toDate() }
  }, [])

  const customer: Types.CustomerCreateInputObject | null = useMemo(() => {
    if (!isNameValid || !isEmailValid) return null;
    if (!name || !email) return null;
    return { name, email }
  }, [])


  const order: Types.OrderCreateInputObject | null = useMemo(() => {
    if (!customer) return null
    if (!event) return null
    const order: Types.OrderCreateInputObject = {
      numberOfPeople: parseInt(quantity),
      status: 'NEW',
      customer: { create: customer },
      event: { create: event },
      message: message,
      dietaryRequirements,
      request: { create: request },
    }
    return order;
  }, [customer, event, message, dietaryRequirements, request, quantity])

  const orderValid = useMemo(() => {
    const result = Schemas.OrderCreateInputObjectSchema.safeParse(order);
    if (result.success) return true;
  }, [order])

  const canSubmit = useMemo(() => {
    if (!dateTime) return false;
    if (!isNameValid || !isEmailValid || !isQuantityValid || !isDietaryRequirementsValid || !isMessageValid) return false;
    return true;
  }, [name, email, quantity, dietaryRequirements, message, dateTime])

  function submit() {
    (async () => {
      try {
        setLoading(true);
        if (!orderValid) throw new Error("Order is not valid");
        if (!canSubmit) throw new Error("canSubmit is false");
        if (!order) throw new Error("Order is null or undefined");
        await Services.Order.addOrder(order)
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
    quantity,
    setQuantity,
    dietaryRequirements,
    setDietaryRequirements,
    message,
    setMessage,
    date,
    setDate,
    isNameValid,
    isEmailValid,
    isQuantityValid,
    isDietaryRequirementsValid,
    isMessageValid,
    isDateValid: true,
    isTimeValid: true,
    time,
    setTime,
    isMobile,
    setTitleVariant,
    titleVariant,
    setLoading,
    setIsMobile,
    windowSize,
    imageSize,
    loading,
    canSubmit
  }
}

