import { NewPostForm } from "./new-post-form";

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">New post</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Share a short update others can learn from.
        </p>
      </div>
      <NewPostForm />
    </div>
  );
}
