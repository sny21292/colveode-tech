"use client";

import { Search } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

/** Filters and search, shared by the work and blog lists. */
export function ExplorerControls({
  label,
  options,
  value,
  onValue,
  query,
  onQuery,
  placeholder,
}: {
  label: string;
  options: string[];
  value: string;
  onValue: (v: string) => void;
  query: string;
  onQuery: (q: string) => void;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
      <ToggleGroup
        type="single"
        spacing={1}
        value={value}
        onValueChange={(v) => v && onValue(v)}
        aria-label={label}
        className="flex-wrap"
      >
        {options.map((o) => (
          <ToggleGroupItem
            key={o}
            value={o}
            variant="outline"
            className="border-border data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background"
          >
            {o}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <InputGroup className="shrink-0 lg:w-80">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder.replace("…", "")}
        />
      </InputGroup>
    </div>
  );
}
