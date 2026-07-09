import { validatePassword, createSession } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();

    if (!password) {
      return Response.json(
        { error: 'Password required' },
        { status: 400 }
      );
    }

    if (!validatePassword(password)) {
      return Response.json(
        { error: 'Invalid password' },
        { status: 401 }
      );
    }

    const sessionId = createSession();

    return Response.json(
      { sessionId, success: true },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
