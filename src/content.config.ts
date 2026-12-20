import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const term = z
  .string()
  .min(1)
  .refine(
    (value) => value === value.trim() && !/[/\\?#%]/.test(value),
    "分类和标签不要带首尾空格、斜杠或 # %",
  );

const notes = defineCollection({
  type: "content_layer",
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    // 创建日期。正文和列表都显示，不随后来的修改自动更新。
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    kind: z.enum(["开发实践", "资料综述", "阅读笔记", "引文汇编"]),
    category: term,
    tags: z.array(term).min(1),
  }),
});

export const collections = { notes };
