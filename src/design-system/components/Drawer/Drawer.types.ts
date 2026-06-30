import type * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { VariantProps } from "class-variance-authority";
import type { drawerContentVariants } from "./Drawer.styles";

export interface DrawerProps extends React.ComponentProps<typeof DialogPrimitive.Root> {}
export interface DrawerTriggerProps extends React.ComponentProps<typeof DialogPrimitive.Trigger> {}
export interface DrawerContentProps 
  extends React.ComponentProps<typeof DialogPrimitive.Content>,
    VariantProps<typeof drawerContentVariants> {}
export interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface DrawerFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface DrawerTitleProps extends React.ComponentProps<typeof DialogPrimitive.Title> {}
export interface DrawerDescriptionProps extends React.ComponentProps<typeof DialogPrimitive.Description> {}
