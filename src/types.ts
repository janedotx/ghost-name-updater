import * as z from 'zod'

export const ReplaceRequestSchema = z.object({
  admin_api_key: z.string().max(89),
  new_name: z.string().max(100),
});
