import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, proofsTable, tasksTable } from "@workspace/db";
import {
  ListProofsQueryParams,
  CreateProofBody,
  DeleteProofParams,
  ListProofsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/proofs", async (req, res): Promise<void> => {
  const params = ListProofsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  let query = db.select().from(proofsTable).$dynamic();
  if (params.data.task_id) {
    query = query.where(eq(proofsTable.task_id, params.data.task_id));
  }

  const proofs = await query.orderBy(sql`${proofsTable.created_at} DESC`);

  const enriched = await Promise.all(proofs.map(async (p) => {
    let task_title: string | null = null;
    if (p.task_id) {
      const [t] = await db.select().from(tasksTable).where(eq(tasksTable.id, p.task_id));
      task_title = t?.title ?? null;
    }
    return { ...p, task_title };
  }));

  res.json(ListProofsResponse.parse(enriched));
});

router.post("/proofs", async (req, res): Promise<void> => {
  const parsed = CreateProofBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [proof] = await db.insert(proofsTable).values(parsed.data).returning();
  let task_title: string | null = null;
  if (proof.task_id) {
    const [t] = await db.select().from(tasksTable).where(eq(tasksTable.id, proof.task_id));
    task_title = t?.title ?? null;
  }
  res.status(201).json({ ...proof, task_title });
});

router.delete("/proofs/:id", async (req, res): Promise<void> => {
  const params = DeleteProofParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [proof] = await db.delete(proofsTable).where(eq(proofsTable.id, params.data.id)).returning();
  if (!proof) {
    res.status(404).json({ error: "Proof not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
