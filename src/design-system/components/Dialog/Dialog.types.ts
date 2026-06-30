import type * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

export interface DialogProps extends React.ComponentProps<typeof DialogPrimitive.Root> {}
export interface DialogTriggerProps extends React.ComponentProps<typeof DialogPrimitive.Trigger> {}
export interface DialogContentProps extends React.ComponentProps<typeof DialogPrimitive.Content> {}
export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface DialogTitleProps extends React.ComponentProps<typeof DialogPrimitive.Title> {}
export interface DialogDescriptionProps extends React.ComponentProps<typeof DialogPrimitive.Description> {}
