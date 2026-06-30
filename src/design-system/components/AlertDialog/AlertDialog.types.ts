import type * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";

export interface AlertDialogProps extends React.ComponentProps<typeof AlertDialogPrimitive.Root> {}
export interface AlertDialogTriggerProps extends React.ComponentProps<typeof AlertDialogPrimitive.Trigger> {}
export interface AlertDialogContentProps extends React.ComponentProps<typeof AlertDialogPrimitive.Content> {}
export interface AlertDialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface AlertDialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface AlertDialogTitleProps extends React.ComponentProps<typeof AlertDialogPrimitive.Title> {}
export interface AlertDialogDescriptionProps extends React.ComponentProps<typeof AlertDialogPrimitive.Description> {}
export interface AlertDialogActionProps extends React.ComponentProps<typeof AlertDialogPrimitive.Action> {}
export interface AlertDialogCancelProps extends React.ComponentProps<typeof AlertDialogPrimitive.Cancel> {}
