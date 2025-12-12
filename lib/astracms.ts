import { createAstraCMSClient } from '@astracms/next'

/**
 * AstraCMS Client
 *
 * This client is used to fetch content from AstraCMS.
 * Configure it with your API key from the AstraCMS dashboard.
 *
 * @see https://astracms.dev/docs
 */
export const astracms = createAstraCMSClient({
  apiKey: process.env.ASTRACMS_API_KEY!,
})