import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import ConfirmationEmail from '@/components/templates/confirmation-email';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
    const { name, email, date, time, quantity, dietary_requirements, message } = await req.json();

    try {
        const data = await resend.emails.send({
            from: 'Her Kitchen Table <hkt@friendy.dev>',
            to: `${email}`,
            subject: `Thank you for your order, ${name}!`,
            react: ConfirmationEmail({ name, email, date, time, quantity, dietary_requirements, message }),
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error });
    }
}