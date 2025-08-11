import { z } from 'zod'

export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  phone: z
    .string()
    .min(7, 'Enter a valid phone number')
    .max(15, 'Phone seems too long')
    .regex(/^[0-9+\-()\s]+$/, 'Only digits and +-( ) allowed'),
  image: z.string().min(1, 'Please add a profile image'),
})
