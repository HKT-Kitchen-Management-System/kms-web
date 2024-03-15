"use client"
import TextInput from "@/components/atoms/textinput/TextInput";
import { useStyles } from "./styles";
import { useOrder } from "./useOrder";
import { Image } from "@/components/atoms/image/Image";
import { Text, TextProps } from "@/components/atoms/text";
import { Button } from "@/components/atoms/button";
import Calendar from "@/components/atoms/calendar/Calendar";
import TimeInput from "@/components/atoms/timePicker/TimeInput";
import { useState, useEffect } from "react";

export default function Home() {
  const order = useOrder()
  const [isMobile, setIsMobile] = useState(false);
  const $styles = useStyles(isMobile)

  const [titleVariant, setTitleVariant] = useState<TextProps['variant']>('h2');

  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1312); // Adjust breakpoint according to your needs
      if (window.innerWidth <= 728) {
        setTitleVariant('h3')
      }

      if (window.innerWidth < 537) {
        setTitleVariant('h4')
      }
    };

    handleResize(); // Check on initial render
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={$styles.root}>
      <div style={$styles.headerContainer}>
        <Image image='hktLogo' size='lg' />
      </div>
      <div style={$styles.titleContainer}>
        <Text color={'white'} fontWeight={600} text="Book Catering" variant={titleVariant} />
        <Text color={'white'} text="with Her Kitchen Table" variant={titleVariant} />
      </div>
      <div style={$styles.formContainer}>
        <div style={$styles.topContainer}>
          {/* make this go into one column on mobile */}
          <div style={$styles.topLeftContainer}>
            <TextInput fullWidth label="Name" value={order.name} setValue={order.setName} variant="outlined" isValid={order.isNameValid} placeholder="Enter your name." />
            <TextInput fullWidth type="email" label="Email" value={order.email} setValue={order.setEmail} variant="outlined" isValid={order.isEmailValid} placeholder="Enter your email." />
            <TextInput fullWidth type='number' label="Quantity" value={order.quantity} setValue={order.setQuantity} variant="outlined" isValid={order.isQuantityValid} placeholder="Enter the quantity." />
            <TextInput fullWidth label="Dietary Requirements" multiline rows={3} maxRows={3} value={order.dietaryRequirements} setValue={order.setDietaryRequirements} variant="outlined" isValid={order.isDietaryRequirementsValid} placeholder="Enter your dietary requirements." />
          </div>
          <div style={$styles.topRightContainer}>
            <TimeInput fullWidth value={order.time} setValue={order.setTime} />
            <Calendar value={order.date} setValue={order.setDate} />
          </div>
        </div>
        <div style={$styles.bottomContainer}>
          <TextInput fullWidth multiline rows={3} maxRows={3} type="Message" label="Message" value={order.message} setValue={order.setMessage} variant="outlined" isValid={order.isMessageValid} placeholder="Enter your message." />
          <div>
            <Button text="Submit" onClick={order.submit} />
          </div>
        </div>
      </div>
    </div>
  );
}
