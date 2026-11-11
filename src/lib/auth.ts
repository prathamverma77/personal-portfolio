import { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/jwt';

/**
 * Verifies that an incoming request carries a valid admin JWT cookie.
 */
export async function isAdminAuthenticated(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get('admin_token')?.value;
  if (!token) return false;

  const payload = await verifyToken(token);
  return Boolean(payload && payload.role === 'admin');
}

