import { storeToken, getMatchedUsers } from '@/lib/auth';

interface TokenMatchRequest {
  sessionId: string;
  token: string;
}

export async function POST(request: Request) {
  try {
    const { sessionId, token }: TokenMatchRequest = await request.json();

    if (!sessionId || !token) {
      return Response.json(
        { success: false, error: 'Session ID and token required' },
        { status: 400 }
      );
    }

    // Store this user's token
    storeToken(sessionId, token);

    // Get all users with matching token
    const matched = getMatchedUsers(token);

    // If more than one user has this token, they're matched
    if (matched.length >= 2) {
      const otherUser = matched.find(id => id !== sessionId);
      
      return Response.json({
        success: true,
        matched: true,
        matchedWith: otherUser,
      });
    }

    return Response.json({
      success: true,
      matched: false,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Token matching failed' },
      { status: 500 }
    );
  }
}
