 export type skill={
    id:string;
    name:string;
    description:string;
    category:string;
};

export let SKILLS:skill[]=[
    {
        id:"1",
        name:"JavaScript",
        description:"A programming language for web development.",
        category:"category 1",
    },
    {
        id:"2",
        name:"TypeScript",
        description:"A strongly typed programming language that builds on JavaScript.",
        category:"category 2",
    },
];

export async function getSkills(){
    await new Promise<void>((resolve) => setTimeout(() => {resolve()}, 3000)); // Simulate a delay
   return[...SKILLS]
}

export async function addSkill(skill: skill) {
    await new Promise<void>((resolve) => setTimeout(resolve, 3000)); // Simulate a delay
    SKILLS.push(skill);
}