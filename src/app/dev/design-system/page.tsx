"use client";

import * as React from "react";
import { Components } from "@/design-system";
const {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Badge,
  Avatar,
  Skeleton,
  Spinner,
} = Components;
import { Search, Settings, User } from "lucide-react";

export default function DesignSystemPage() {
  return (
    <div className="container mx-auto py-12 space-y-16">
      <div>
        <h1 className="text-4xl font-bold mb-4">Design System Catalog</h1>
        <p className="text-muted-foreground">
          Visualizador de componentes de UI de Blath.
        </p>
      </div>

      {/* Buttons */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Buttons</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="success">Success</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="flex flex-wrap gap-4 items-center mt-4">
          <Button size="xs">Size XS</Button>
          <Button size="sm">Size SM</Button>
          <Button size="md">Size MD</Button>
          <Button size="lg">Size LG</Button>
          <Button size="xl">Size XL</Button>
        </div>
        <div className="flex flex-wrap gap-4 items-center mt-4">
          <Button isLoading>Loading</Button>
          <Button leftIcon={<Settings className="w-4 h-4" />}>Left Icon</Button>
          <Button rightIcon={<Settings className="w-4 h-4" />}>Right Icon</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      {/* Inputs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Inputs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input placeholder="Default input" />
          <Input placeholder="Error input" state="error" />
          <Input placeholder="Disabled input" disabled />
          <Input placeholder="With prefix" prefixNode={<Search className="w-4 h-4" />} />
          <Input placeholder="With suffix" suffixNode={<span className="text-xs">Optional</span>} />
        </div>
      </section>

      {/* Cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Standard Card</CardTitle>
              <CardDescription>Description goes here.</CardDescription>
            </CardHeader>
            <CardBody>
              <p className="text-sm">This is the body content of the card.</p>
            </CardBody>
            <CardFooter>
              <Button variant="outline" size="sm">Action</Button>
            </CardFooter>
          </Card>

          <Card variant="flat">
            <CardHeader>
              <CardTitle>Flat Card</CardTitle>
              <CardDescription>Description goes here.</CardDescription>
            </CardHeader>
            <CardBody>
              <p className="text-sm">This is a flat variant without shadow.</p>
            </CardBody>
          </Card>
        </div>
      </section>

      {/* Dialogs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Dialogs</h2>
        <div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog Title</DialogTitle>
                <DialogDescription>
                  This is a standard dialog component used for modals.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <p className="text-sm text-muted-foreground">Dialog body content.</p>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Drawers */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Drawers</h2>
        <div className="flex gap-4">
          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Open Right Drawer</Button>
            </DrawerTrigger>
            <DrawerContent side="right">
              <DrawerHeader>
                <DrawerTitle>Right Drawer</DrawerTitle>
                <DrawerDescription>Settings and configurations.</DrawerDescription>
              </DrawerHeader>
              <div className="p-6 flex-1">
                <p className="text-sm">Drawer content goes here.</p>
              </div>
              <DrawerFooter>
                <Button variant="outline">Close</Button>
                <Button>Save</Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Open Left Drawer</Button>
            </DrawerTrigger>
            <DrawerContent side="left">
              <DrawerHeader>
                <DrawerTitle>Left Drawer</DrawerTitle>
                <DrawerDescription>Navigation or filters.</DrawerDescription>
              </DrawerHeader>
              <div className="p-6 flex-1">
                <p className="text-sm">Drawer content goes here.</p>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </section>

      {/* Dropdowns */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Dropdowns</h2>
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Open Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      {/* Tooltips */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Tooltips</h2>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>This is a helpful tooltip.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </section>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Badges</h2>
        <div className="flex flex-wrap gap-4">
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </section>

      {/* Avatars */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Avatars</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Avatar fallbackText="JD" />
          <Avatar fallbackText="JD" status="online" />
          <Avatar fallbackText="AB" status="offline" />
          <Avatar fallbackText="XY" status="busy" />
          <Avatar fallbackText="ZA" status="away" />
        </div>
      </section>

      {/* Skeletons */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Skeletons</h2>
        <div className="flex flex-col gap-4 max-w-sm">
          <div className="flex items-center space-x-4">
            <Skeleton variant="avatar" className="h-12 w-12" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
          <Skeleton variant="card" className="h-32 w-full" />
        </div>
      </section>

      {/* Spinners */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Spinners</h2>
        <div className="flex gap-4 items-center">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </div>
      </section>

    </div>
  );
}
