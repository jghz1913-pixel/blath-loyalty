"use client";

import * as React from "react";
import { LogOut, Settings, User } from "lucide-react";
import { Avatar } from "../Avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "../DropdownMenu";
import type { UserMenuProps } from "./UserMenu.types";
import { cn } from "@/utils/cn";

/**
 * @component UserMenu
 * @description Enterprise UserMenu component for the App Shell.
 * 
 * @usage
 * Place at the bottom of the Sidebar or in the Topbar.
 */
export const UserMenu = React.forwardRef<HTMLDivElement, UserMenuProps>(
  ({ name, email, avatarUrl, className, ...props }, ref) => {
    // We render a trigger that looks like a row with the avatar and name
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Avatar src={avatarUrl} fallbackText={name} size="sm" />
              <div className="flex flex-1 flex-col overflow-hidden">
                <span className="truncate text-sm font-medium">{name}</span>
                <span className="truncate text-xs text-muted-foreground">{email}</span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{name}</p>
                <p className="text-xs leading-none text-muted-foreground">{email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Perfil</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Configuración</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:bg-destructive focus:text-destructive-foreground">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Cerrar sesión</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }
);
UserMenu.displayName = "UserMenu";
