import type { NextApiRequest, NextApiResponse } from "next";
import { QUESTIONS } from "@/lib/questions";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(QUESTIONS.map(({ id, title }) => ({ id, title })));
}
