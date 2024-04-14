import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import ConfirmationEmail from '@/components/templates/confirmation-email';
import ConfirmationOfOrderRequestEmail from "@/components/templates/confirmation-of-order-request-email";
import RejectionOfOrderRequestEmail from "@/components/templates/rejection-of-order-request-email";
import WithdrawFromOrderEmail from "@/components/templates/withdraw-from-order-email";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
    const { name, email, date, time, quantity, dietary_requirements, message, type, mealArtistName, orderNo } = await req.json();

    let emailTemplate;
    let to: string;
    let subject: string;
    switch (type) {
        case 'confirmation':
            emailTemplate = ConfirmationEmail({name, email, date, time, quantity, dietary_requirements, message});
            to = `${email}`
            subject = `Thank you for your order, ${name}!`;
            break;
        case 'confirmation-of-order-request':
            emailTemplate = ConfirmationOfOrderRequestEmail({name, email});
            to = `${email}`
            subject = `Your order has progressed, ${name}!`
            break;
        case 'rejection-of-order-request':
            emailTemplate = RejectionOfOrderRequestEmail({name, email});
            to = `${email}`
            subject = `Sorry, your order could not be fulfilled, ${name}`
            break;
        case 'cancellation-of-order':
            emailTemplate = RejectionOfOrderRequestEmail({name, email});
            to = `${email}`
            subject = `Sorry, your order was cancelled, ${name}`
            break;
        case 'withdraw-from-order':
            emailTemplate = WithdrawFromOrderEmail({mealArtistName, orderNo});
            to = `${process.env.COORDINATOR_EMAIL}`
            subject = `A meal artist has withdrawn`
            break;
        default:
            throw new Error('Invalid email type');
    }

    try {
        const data = await resend.emails.send({
            from: 'Her Kitchen Table <hkt@friendy.dev>',
            to: to,
            subject: subject,
            react: emailTemplate,
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error });
    }
}