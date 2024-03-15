"use client"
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
  const windowSize = useWindowSize({ onResize: (width, height) => handleResize({ setTitleVariant, setIsMobile, setImageSize }) });
  const [titleVariant, setTitleVariant] = useState<TextProps['variant']>('h2');

  const dateTime: Dayjs | null = useMemo(() => {
    if (!date) return null;
    return time ? date.add(time.hour(), 'hour').add(time.minute(), 'minute') : date;
  }, [date, time])


  function submit() {
    (async () => {
      try {
        if (!dateTime) return;
        if (!isNameValid || !isEmailValid || !isQuantityValid || !isDietaryRequirementsValid || !isMessageValid) return;
        setLoading(true);
        console.log("Submitting order");
        const customer = await Services.Customer.addCustomer(email, name)
        const request = await Services.Request.addRequest('PENDING', 'ORDER')
        const event = await Services.Event.addEvent(dateTime.toDate(), null, null, 'ORDER')
        const order = await Services.Order.addOrder(customer.id, event.id, parseInt(quantity), null, request.id, 'NEW')

        console.log("SUCCESS!")
        console.log("Request", request);
        console.log("Customer", customer);
        console.log("Event", event);
        console.log("Order", order);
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
  }
}
