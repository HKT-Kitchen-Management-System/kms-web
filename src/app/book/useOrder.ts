"use client"
import { ImageProps } from "@/components/atoms/image/Image";
import { useRouter } from 'next/navigation'
import { TextProps } from "@/components/atoms/text";
import { useWindowSize } from "@/hooks";
import { Services } from "@/services";
import { Dayjs } from "dayjs";
import { useEffect, useMemo, useState } from "react";
import { z } from 'zod';
import { Prisma } from '@prisma/client';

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

const MIN_DATE = Date.now() + 1000 * 60 * 60 * 24 * 10; // 10 days from now
const beforeDate = new Date(MIN_DATE);

export function useOrder() {
  const [imageSize, setImageSize] = useState<ImageProps['size']>('lg');
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState('1');
  const [dietaryRequirements, setDietaryRequirements] = useState("");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState<Dayjs | null>(null);
  const [time, setTime] = useState<Dayjs | null>(null);
  // date must be in the future
  const isDateValid = useMemo(() => {
    // date must be 10 business days in the future
    if (!date) {
      console.log("date is null");
      return false;
    }
    if (date.isBefore(beforeDate)) {
      console.log("date is before", date.format('YYYY-MM-DD'));
      return false;
    }
    console.log("date is valid", date.format('YYYY-MM-DD'));
    return true;
  }, [date, time])
  useEffect(() => {
    console.log("date", date?.format('YYYY-MM-DD'));
  }, [date, time])
  const isNameValid = useMemo(() => { return validateName(name) }, [name])
  const isEmailValid = useMemo(() => { return validateEmail(email) }, [email])
  const isQuantityValid = useMemo(() => { return validateQuantity(quantity) }, [quantity])
  const isDietaryRequirementsValid = useMemo(() => { return validateDietaryRequirements(dietaryRequirements) }, [dietaryRequirements])
  const isMessageValid = useMemo(() => { return validateMessage(message) }, [message])
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const windowSize = useWindowSize({ onResize: (_width, _height) => handleResize({ setTitleVariant, setIsMobile, setImageSize }) });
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
    setQuantity('1');
    setDietaryRequirements("");
    setMessage("");
    setDate(null);
    setTime(null);
    setSuccess(false);
  }

  const request: Prisma.RequestCreateNestedOneWithoutOrderInput['create'] = useMemo(() => {
    const request: Prisma.RequestCreateNestedOneWithoutOrderInput['create'] = { type: 'ORDER', status: 'PENDING' }
    return request
  }, [])

  const dateTime: Dayjs | null = useMemo(() => {
    if (!date) return null;
    return time ? date.add(time.hour(), 'hour').add(time.minute(), 'minute') : date;
  }, [date, time])

  // const order: Prisma.OrderCreateInput | null = useMemo(() => {
  //   if (!customer) return null
  //   if (!event) return null
  //   const order: Prisma.OrderCreateInput = {
  //     numberOfPeople: parseInt(quantity),
  //     status: 'NEW',
  //     customer: { create: customer },
  //     event: { create: event },
  //     message: message,
  //     dietaryRequirements,
  //     request: { create: request },
  //   }
  //   return order;
  // }, [customer, event, message, dietaryRequirements, request, quantity])

  const orderValid = useMemo(() => {
    if (!dateTime) return false;
    if (!isDateValid) return false;
    const order: Prisma.OrderCreateInput = {
      numberOfPeople: parseInt(quantity),
      status: 'NEW',
      customer: { create: { name, email } },
      event: { create: { type: 'ORDER', start: dateTime?.toDate() } },
      message: message,
      dietaryRequirements,
      request: { create: request },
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
  }, [message, dietaryRequirements, request, quantity, isDateValid])

  const canSubmit = useMemo(() => {
    if (!dateTime) return false;
    if (!isNameValid || !isEmailValid || !isQuantityValid || !isDietaryRequirementsValid || !isMessageValid || !orderValid) return false;
    return true;
  }, [name, email, quantity, dietaryRequirements, message, dateTime, isDateValid])

  function submit() {
    (async () => {
      try {
        setLoading(true);
        if (!canSubmit) throw new Error("canSubmit is false");
        if (!dateTime) return false;
        const order: Prisma.OrderCreateInput = {
          numberOfPeople: parseInt(quantity),
          status: 'NEW',
          customer: { create: { name, email } },
          event: { create: { type: 'ORDER', start: dateTime?.toDate() } },
          message: message,
          dietaryRequirements,
          request: { create: request },
        }
        if (!orderValid) {
          console.log(order);
          throw new Error("Order is not valid");
        }
        if (!canSubmit) throw new Error("canSubmit is false");
        if (!order) throw new Error("Order is null or undefined");
        // await prisma.order.create({ data: order })
        await Services.Order.addOrder(order);
        setSuccess(true);
        router.push('/');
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
    canSubmit,
    success,
    pageLoaded,
  }
}

