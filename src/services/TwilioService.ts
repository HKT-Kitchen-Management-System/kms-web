"use server"

import { Twilio } from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_PHONE_NUMBER;

const client = new Twilio(accountSid, authToken);

export async function sendMessage(to: string, message: string) {
    try {
        await client.messages.create({
            body: message,
            from: fromNumber,
            to: to
        });
        console.log('Message sent successfully.');
        console.log(message)
    } catch (error) {
        console.error('Error sending message:', error);
        console.log(message)
        throw error;
        }

}