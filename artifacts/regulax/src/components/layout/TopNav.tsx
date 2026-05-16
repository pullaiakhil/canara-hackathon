import { Bell, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function TopNav() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card/50 px-6 backdrop-blur-xl">
      <div className="flex w-full max-w-md items-center gap-2">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="w-full bg-background/50 pl-9 border-white/10 focus-visible:ring-blue-500/50"
            placeholder="Search regulations, tasks, or branches..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative hover:bg-white/5">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
        </Button>
        <div className="h-8 w-px bg-border" />
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium leading-none">Ravi Sharma</span>
            <span className="text-xs text-muted-foreground">Chief Compliance Officer</span>
          </div>
          <Avatar className="h-9 w-9 border border-white/10">
            <AvatarImage src="https://i.pravatar.cc/150?u=ravi" />
            <AvatarFallback>RS</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
