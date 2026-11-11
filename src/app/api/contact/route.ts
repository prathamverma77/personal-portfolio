import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Message from '@/models/Message';
import { isAdminAuthenticated } from '@/lib/auth';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_PAYLOAD_BYTES = 8 * 1024; // 8 KB hard payload cap
const CONTACT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const CONTACT_MAX_REQUESTS = 5;

// POST: Public endpoint to submit contact form message
export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(request.headers.get('content-length') || 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { success: false, message: 'Request payload too large' },
        { status: 413 }
      );
    }

    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit(`contact:${clientIp}`, {
      windowMs: CONTACT_WINDOW_MS,
      maxRequests: CONTACT_MAX_REQUESTS,
    });

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many messages sent. Please wait a few minutes before trying again.',
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: 'Invalid JSON request body' },
        { status: 400 }
      );
    }

    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return NextResponse.json(
        { success: false, message: 'Invalid request payload' },
        { status: 400 }
      );
    }

    const { name, email, message, website } = rawBody as Record<string, unknown>;

    // Silent drop for automated bots filling the hidden honeypot field
    if (typeof website === 'string' && website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: 'Your message has been sent successfully!' },
        { status: 201 }
      );
    }

    if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
      return NextResponse.json(
        { success: false, message: 'All fields (name, email, message) must be valid text' },
        { status: 400 }
      );
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return NextResponse.json(
        { success: false, message: 'All fields (name, email, message) are required' },
        { status: 400 }
      );
    }

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      return NextResponse.json(
        { success: false, message: 'Name must be between 2 and 100 characters' },
        { status: 400 }
      );
    }

    if (trimmedEmail.length > 254 || !EMAIL_REGEX.test(trimmedEmail)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    if (trimmedMessage.length > 500) {
      return NextResponse.json(
        {
          success: false,
          message: `Message cannot exceed 500 characters (currently ${trimmedMessage.length} characters)`,
        },
        { status: 400 }
      );
    }

    await connectDB();

    await Message.create({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Your message has been sent successfully!',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('API /api/contact POST Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

// GET: Admin-protected endpoint to retrieve contact form messages
export async function GET(request: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated(request);
    if (!authenticated) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    const messages = await Message.find({}).sort({ createdAt: -1 }).lean();

    return NextResponse.json(
      {
        success: true,
        count: messages.length,
        data: messages,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, private',
        },
      }
    );
  } catch (error) {
    console.error('API /api/contact GET Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}
