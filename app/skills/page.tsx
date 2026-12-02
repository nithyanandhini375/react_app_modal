import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Browse Skills | Agent Skills Manager",
  description: "Explore public AI agent skills created by the community",
};

async function getPublicSkills() {
  const skills = await prisma.skill.findMany({
    where: { isPublic: true },
    include: {
      author: {
        select: { name: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return skills;
}

async function PublicSkills() {
  const skills = await getPublicSkills();

  return (
    skills.length === 0 ? (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📭</div>
        <h2 className="text-xl font-semibold mb-2">No skills yet</h2>
        <p className="text-base-content/70 mb-4">
          Be the first to create a skill!
        </p>
        <Link href="/register" className="btn btn-primary">
          Get Started
        </Link>
      </div>
    ) : (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill) => (
          <Link
            key={skill.id}
            href={`/skills/${skill.id}`}
            className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow"
          >
            <div className="card-body">
              <h2 className="card-title">{skill.name}</h2>
              <p className="text-base-content/70 line-clamp-2">
                {skill.description}
              </p>
              <div className="card-actions justify-between items-center mt-4">
                <span className="text-sm text-base-content/60">
                  by {skill.author.name}
                </span>
                <span className="text-xs text-base-content/50">
                  {new Date(skill.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    )
  );
}

export default function SkillsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Public Skills Gallery</h1>
          <p className="text-base-content/70 mt-2">
            Skills are loaded directly from the database
          </p>
        </div>
        <div className="badge badge-secondary badge-lg">Live data</div>
      </div>
      <Suspense fallback={<div className="text-center py-16">Loading skills...</div>}>
        <PublicSkills />
      </Suspense>
    </div>
  );
}
