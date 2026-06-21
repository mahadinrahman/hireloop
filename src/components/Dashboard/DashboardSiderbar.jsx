import { getUserSession } from "@/lib/core/session";
import {LayoutSideContentLeft, Plus, Envelope, Gear, House, Briefcase, Person, Magnifier, Bookmark, FileText, CreditCard, } from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import { Building, NewspaperIcon, Users } from "lucide-react";
import Link from "next/link";

export async function DashboardSidebar() {
  const user=await getUserSession();

  const recruiterNavItems = [
    {icon: House, label: "Home" ,href:"/Dashboard/recruiter"},
    {icon: NewspaperIcon, label: "Jobs", href: "/Dashboard/recruiter/jobs"},
    {icon: Plus, label: "Create a Job" ,href: "/Dashboard/recruiter/jobs/new"},
    {icon: Briefcase, label: "Company" ,href: "/Dashboard/recruiter/company"},
    {icon: Envelope, label: "Messages",href: "#"},
    {icon: Person, label: "Profile",href: "#"},
    {icon: Gear, label: "Settings",href: "#"},
  ];

  const seekerNavItems = [
    {icon: House, label: "Home" ,href:"/Dashboard/seeker"},
    {icon: Magnifier, label: "Jobs", href: "/Dashboard/seeker"},
    {icon: FileText, label: "Application" ,href: "/Dashboard/seeker/applications"},
    {icon: CreditCard, label: "Billing" ,href: "/Dashboard/seeker"},
    {icon: Gear, label: "Settings",href: "#"},
   
  ];
  const adminNavItems = [
    {icon: House, label: "Home" ,href:"/Dashboard/admin"},
    {icon: Users, label: "users", href: "/Dashboard/admin/users"},
    {icon: Building, label: "Comapanies" ,href: "/Dashboard/admin/companies"},
    {icon: Briefcase, label: "jobs" ,href: "/Dashboard/admin"},
    {icon: CreditCard, label: "Patments",href: "#"},
    {icon: Gear, label: "Settings",href: "#"},
   
  ];
  
  const navLinksMap={
    seeker:seekerNavItems,
    recruiter:recruiterNavItems,
    admin:adminNavItems
  }
  const navItems=navLinksMap[user?.role || 'seeker'];

  return (
    <div>
        {/* large device */}
        <aside className="hidden md:block w-64 shrink-0 border-r border-default p-4">
             <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link href={item.href}  key={item.label}>
                  <button
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                    type="button"
                  >
                    <item.icon className="size-5 text-muted" />
                    {item.label}
                  </button>
                  </Link>
                ))}
              </nav>
        </aside>


      {/* small device */}
        <Drawer>
      <Button  className="md:hidden" variant="secondary">
        <LayoutSideContentLeft />
        Sidebar
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Sidebar</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link href={item.href}  key={item.label}><button
                   className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                    type="button"
                  >
                    <item.icon className="size-5 text-muted" />
                    {item.label}
                  </button></Link>
                ))}
              </nav>
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
    </div>
    
  );
}