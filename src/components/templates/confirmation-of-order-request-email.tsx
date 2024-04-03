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

type ConfirmationOfOrderRequestEmailProps = {
    name: string;
    email: string;
};

const ConfirmationOfOrderRequestEmail = ({ name, email }: ConfirmationOfOrderRequestEmailProps) => {
    const previewText = `Your order has progressed!`;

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
                        <Text className='text-black text-[14px] leading-[24px]'> Your order has progressed! </Text>
                        <Text className='text-black text-[14px] leading-[24px]'> Our friendly team will contact you with a customised menu based on your requirements shortly. </Text>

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

export default ConfirmationOfOrderRequestEmail;