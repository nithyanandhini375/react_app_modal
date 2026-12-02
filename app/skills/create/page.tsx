"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { addSkill } from "../SKILLS";

export default function NewSkillPage() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    try {
      const formData = new FormData(event.currentTarget);
      await addSkill({
        id: String(Date.now()),
        name: String(formData.get("name")),
        description: String(formData.get("description")),
        category: String(formData.get("category")),
      });
      router.push("/skills");
    } catch {
      setMessage("Could not create the skill. Please try again.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-md mx-auto flex flex-col gap-4">
      <input required placeholder="Skill Name" name="name" className="input input-bordered w-full" />
      <textarea required name="description" placeholder="Description" className="textarea textarea-bordered w-full" />
      <input required type="text" name="category" placeholder="Category" className="input input-bordered w-full" />
      <p aria-live="polite" className="text-red-500">{message}</p>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Creating..." : "Create Skill"}
      </button>
    </form>
  );
}
