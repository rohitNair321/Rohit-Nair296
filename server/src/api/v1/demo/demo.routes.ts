import { Router, type Request, type Response } from 'express';
import { DEMO_COMPONENTS, type DemoComponentRow } from '../../../demo/demoData';
import { sendSuccess } from '../../../utils/ApiResponse';

export const demoRouter = Router();

/**
 * GET /api/v1/demo/table
 * Server-side search, filter, sort, and pagination endpoint powering Mimas UI live docs playgrounds.
 */
demoRouter.get('/table', (req: Request, res: Response) => {
  const page = Math.max(1, Number.parseInt(String(req.query.page ?? '1'), 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(String(req.query.limit ?? '8'), 10) || 8));
  const search = String(req.query.search ?? '').trim().toLowerCase();
  const category = String(req.query.category ?? '').trim();
  const tier = String(req.query.tier ?? '').trim();
  const sortBy = String(req.query.sortBy ?? 'name') as keyof DemoComponentRow;
  const sortDir = String(req.query.sortDir ?? 'asc') === 'desc' ? -1 : 1;

  let items = [...DEMO_COMPONENTS];

  if (search) {
    items = items.filter(
      (c) =>
        c.name.toLowerCase().includes(search) ||
        c.tag.toLowerCase().includes(search) ||
        c.category.toLowerCase().includes(search)
    );
  }
  if (category) {
    items = items.filter((c) => c.category.toLowerCase() === category.toLowerCase());
  }
  if (tier) {
    items = items.filter((c) => c.tier.toLowerCase() === tier.toLowerCase());
  }

  const sortableKeys: Array<keyof DemoComponentRow> = ['name', 'category', 'tier', 'status', 'bundleKb'];
  if (sortableKeys.includes(sortBy)) {
    items.sort((a, b) => {
      const av = a[sortBy];
      const bv = b[sortBy];
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * sortDir;
      }
      return String(av).localeCompare(String(bv)) * sortDir;
    });
  }

  const total = items.length;
  const start = (page - 1) * limit;
  const rows = items.slice(start, start + limit);

  sendSuccess(res, {
    rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});

demoRouter.get('/components', (_req: Request, res: Response) => {
  sendSuccess(res, { count: DEMO_COMPONENTS.length, items: DEMO_COMPONENTS });
});
