import { OrderWithMenuOptionsAndShifts } from '@/types';
import {
  Link,
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html, Img,
  Preview,
  Tailwind,
  Text,
} from '@react-email/components';
import * as React from 'react';

type ActionRequiredEmailProps = {
  order: OrderWithMenuOptionsAndShifts
  name: string | null;
};

const ActionRequiredEmail = ({ order, name }: ActionRequiredEmailProps) => {
  const previewText = `Your action is required on order ORD${order.id}`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Tailwind>
        <Body className='bg-white my-auto mx-auto font-sans'>
          <Container className='my-[20px] mx-auto p-[20px] max-w-4xl'>
            <Img
              src={`https://user-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_630,w_1200,f_auto,q_auto/1120680/275794_370831.jpeg`}
              width="50"
              height="50"
              alt="Her Kitchen Table"
            />
            <Heading className='text-black text-[20px] font-normal text-left'>
              <strong>Hello {name}</strong>
            </Heading>
            <Text className='text-black text-[14px] leading-[24px]'>
              Your action is required on order <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/orders/${order.id}`}>ORD{order.id}</Link> in the Kitchen Management System
            </Text>

            <Text className='text-black text-[14px] leading-[24px]'>2 days have elapsed since this order was created and the minimum available meal artists reqiured for the order has not been reached yet</Text>

            <Text className='text-black text-[14px] leading-[24px]'>— The Her Kitchen Management System</Text>

            <Hr className='my-[16px] mx-0 w-full' />

            <Text className='text-[#666666] text-[12px]'>
              © Her Kitchen Table, 2024
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default ActionRequiredEmail;
