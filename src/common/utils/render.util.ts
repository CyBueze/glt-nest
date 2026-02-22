// src/common/utils/render.util.ts

import { Response, Request } from 'express';

export function renderView(
  req: Request,
  res: Response,
  view: string,
  data: Record<string, any> = {},
) {
  const isHtmx = req.headers['hx-request'];

  return res.render(`pages/${view}`, {
    ...data,
    layout: isHtmx ? false : 'layouts/layout',
  });
}