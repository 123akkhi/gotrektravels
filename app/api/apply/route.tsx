import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Keep this key hardcoded for now since we know it works
const resend = new Resend('re_R48mRfx2_fFFMyBGoPj7zpfU9PzChT8nt');

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const post = formData.get('post') as string;
    const message = formData.get('message') as string;
    const file = formData.get('resume') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Convert file to Buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Send via Resend
    const { data, error } = await resend.emails.send({
      from: 'Careers <hr@gotrektravels.com>',
      to: 'mailgotrek@gmail.com',
      subject: `🏔️ New Application: ${post} - ${name}`,
      text: `Name: ${name}\nPhone: ${phone}\nPosition: ${post}\n\nMessage:\n${message}`,
      attachments: [{ filename: file.name, content: buffer }],
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // SUCCESS: This tells the frontend to stop the "Sending" spinner
    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });

  } catch (error: any) {
    console.error("Fatal Error:", error);
    return NextResponse.json({ error: error.message || 'Server Error' }, { status: 500 });
  }
}