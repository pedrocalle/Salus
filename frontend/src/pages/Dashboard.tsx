import {
  Bomb,
  IceCream,
  PersonStanding,
  Plus,
  Skull,
  TypeOutline,
} from "lucide-react";
import Card from "../components/Card";
import { SideMenu } from "../components/SideMenu";
import WelcomeCard from "../components/WelcomeCard";
import OverallProjects from "../components/OverallProjects";
import ProjectAttention from "../components/ProjectAttention";
import Timeline from "../components/Timeline";
import { ProjectsList } from "../components/ProjectList";
import type { Project } from "../types/project";

const projects: Project[] = [
  {
    id: "1",
    name: "Chakra Soft UI Version",
    icon: <Plus className="text-pink-500" />,
    members: ["/avatars/1.png"],
    budget: "$14,000",
    completion: 60,
  },
  {
    id: "2",
    name: "Add Progress Track",
    icon: <TypeOutline className="text-blue-400" />,
    members: ["/avatars/4.png"],
    budget: "$3,000",
    completion: 10,
  },
  {
    id: "3",
    name: "Fix Platform Errors",
    icon: <PersonStanding className="text-green-400" />,
    members: ["/avatars/2.png"],
    budget: "Not set",
    completion: 100,
  },
  {
    id: "4",
    name: "Launch our Mobile App",
    icon: <IceCream className="text-green-500" />,
    members: ["/avatars/1.png"],
    budget: "$32,000",
    completion: 100,
  },
  {
    id: "5",
    name: "Add the New Pricing Page",
    icon: <Bomb className="text-blue-400" />,
    members: ["/avatars/3.png"],
    budget: "$400",
    completion: 25,
  },
  {
    id: "6",
    name: "Add the New Pricing Page",
    icon: <Bomb className="text-blue-400" />,
    members: ["/avatars/3.png"],
    budget: "$400",
    completion: 25,
  },
];

export function Dashboard() {
  return (
    <div className="relative flex w-screen h-screen p-4 overflow-hidden">
      <div
        className="
          absolute inset-0
          bg-center bg-cover
          bg-[url('/src/assets/images/backgrounds/dashboard.jpg')]
          blur-2xl
          scale-110
          -z-10
        "
      />
      <SideMenu />
      <div className="absolute inset-0 bg-black/10" />

      <div className="flex flex-col w-full gap-6 px-6 min-h-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            amount="18657"
            icon={<Skull />}
            percentage="+55%"
            title="Total Vulnerabilities"
          />
          <Card
            amount="2,300"
            icon={<Skull />}
            percentage="+5%"
            title="Today's Users"
          />
          <Card
            amount="+3,052"
            icon={<Skull />}
            percentage="-14%"
            title="New Clients"
          />
          <Card
            amount="$173,000"
            icon={<Skull />}
            percentage="+8%"
            title="Total Sales"
          />
        </div>

        <div className="flex flex-1 grow gap-5">
          <WelcomeCard name="Pedro" />
          <OverallProjects percentage={90} />
          <ProjectAttention score={4.7} />
        </div>
        <div className="flex gap-5">
          <Timeline />
          <ProjectsList projects={projects} />
        </div>
      </div>
    </div>
  );
}
