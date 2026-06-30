import type * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

export interface PopoverProps extends React.ComponentProps<typeof PopoverPrimitive.Root> {}
export interface PopoverTriggerProps extends React.ComponentProps<typeof PopoverPrimitive.Trigger> {}
export interface PopoverContentProps extends React.ComponentProps<typeof PopoverPrimitive.Content> {}
