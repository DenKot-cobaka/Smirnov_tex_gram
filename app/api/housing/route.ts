import { handleHousing } from '@/lib/housing-api.js';

export const runtime = 'nodejs';
export const maxDuration = 30;

export const GET = handleHousing;
export const POST = handleHousing;
export const PATCH = handleHousing;
export const DELETE = handleHousing;
