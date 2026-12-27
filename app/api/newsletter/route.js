import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const  transporter = nodemailer.createTransport({
    host : process.env.SMTP_HOST,
    port : Number(process.env.SMTP_PORT),
    secure : false,

    auth : {
        user : process.env.SMTP_USER,
        pass : process.env.SMTP_PASS,
    },  

});

export async function POST(request) {
    

   


    try{    
        const body = await request.json();

        const {email} = body;
        const cleanEmail = email?.trim();

         if(!cleanEmail) {
        return NextResponse.json(
            {message: "Email is required"},
            {status: 400}
        );

    }
    const cleanEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!cleanEmailPattern.test(cleanEmail)) {
        return NextResponse.json(
            {message: "Invalid email format"},
            {status: 400}
        );
    }

        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: process.env.NEWSLETTER_TO_EMAIL,
            subject: "New Newsletter Subscription",
            text: `A new user subscribed to the newsletter.
                    Subscriber Email: ${cleanEmail}`,
        });   

        return NextResponse.json(
            {message : "Newsletter subscription successful!"},
            {status : 200},
        );

    }catch (error){
        console.error("Newsletter Error:", error); 

        return NextResponse.json(
            {message : "Unable to subscribe. Please try again later."},
            {status : 500},
        );
        
    }

}
