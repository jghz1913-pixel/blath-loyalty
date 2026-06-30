// ContextMenu shares the exact same design language and styling rules as DropdownMenu.
// We duplicate the specific constants here to keep the features decoupled as requested 
// by the feature-sliced architecture.

export const contextMenuContentStyles =
  "z-[1400] min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2";

export const contextMenuItemStyles =
  "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export const contextMenuLabelStyles =
  "px-2 py-1.5 text-sm font-semibold text-foreground";

export const contextMenuSeparatorStyles =
  "-mx-1 my-1 h-px bg-border";

export const contextMenuSubTriggerStyles =
  "flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground";
