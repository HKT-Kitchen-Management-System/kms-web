import {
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

type ConfirmationEmailProps = {
    name: string;
    email: string;
    date: string;
    time: string;
    quantity: string;
    dietary_requirements: string;
    message: string;
};

const ConfirmationEmail = ({ name, email, date, time, quantity, dietary_requirements, message }: ConfirmationEmailProps) => {
    const previewText = `Thank you for your order enquiry!`;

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
                            <strong>Hello {name},</strong>
                        </Heading>
                        <Text className='text-black text-[14px] leading-[24px]'>
                            Thank you for your enquiry! This is a confirmation of your request. Our friendly
                            team will be in contact in 2-5 business days.
                            <Text className='text-black text-[14px] leading-[24px]'> <strong>Date of Catering: </strong>{date} </Text>
                            <Text className='text-black text-[14px] leading-[24px]'> <strong>Time of Catering: </strong>{time} </Text>
                            <Text className='text-black text-[14px] leading-[24px]'> <strong>Quantity of People: </strong>{quantity} </Text>
                            <Text className='text-black text-[14px] leading-[24px]'> <strong>Dietary Requirements: </strong>{dietary_requirements} </Text>
                        </Text>
                        <Text className='text-black text-[14px] leading-[24px]'>
                            If there are any problems or if you have any questions, please reach out to our
                            friendly team by email at info@herkitchentable.com.au,
                            or simply reply back to this email. </Text>
                        <Text className='text-black text-[14px] leading-[24px]'>— The Her Kitchen Table team</Text>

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

export default ConfirmationEmail;