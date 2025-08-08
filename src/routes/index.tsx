import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { appendFile, readFile } from "fs/promises";
import { startTransition, useOptimistic } from "react";

const DB = "./db.txt";

const getLinesFn = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const lines = (await readFile(DB, "utf-8"))
      .split("\n")
      .filter((line) => line.length > 0);
    return lines;
  } catch (_) {
    return [];
  }
});

const writeLinesFn = createServerFn({ method: "POST" })
  .validator((data: string) => data)
  .handler(async ({ data }) => {
    await appendFile(DB, data + "\n");
  });

export const Route = createFileRoute("/")({
  loader: () => getLinesFn(),
  component: RouteComponent,
});

function RouteComponent() {
  const lines = Route.useLoaderData();
  const router = useRouter();
  const [optimistic, addOptimistic] = useOptimistic(
    lines,
    (state, newItem: string) => {
      return [...state, newItem];
    },
  );

  const optimisticAction = async (formData: FormData) => {
    const data = formData.get("content") as string;
    addOptimistic(data);
    startTransition(async () => {
      await writeLinesFn({ data });
      await router.invalidate({ sync: true });
    });
  };

  return (
    <div>
      {optimistic.map((text, idx) => (
        <div key={idx}>{text}</div>
      ))}
      <form action={optimisticAction}>
        <input name="content" />
        <button>Add</button>
      </form>
    </div>
  );
}
