"use client"

import type { SVGProps } from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { springStateChange } from "@/lib/motion"

const Accordion = AccordionPrimitive.Root

// Base UI className can be a state function; the wrappers feed it to cn(), so
// narrow it to a plain string (same treatment as the other ported files).
type WithClassName<P> = Omit<P, "className"> & { className?: string }

function AccordionItem({
  className,
  ...props
}: WithClassName<AccordionPrimitive.Item.Props>) {
  return (
    <AccordionPrimitive.Item className={cn("border-b", className)} {...props} />
  )
}
AccordionItem.displayName = "AccordionItem"

function AccordionTrigger({
  className,
  children,
  indicator = "chevron",
  ...props
}: WithClassName<AccordionPrimitive.Trigger.Props> & {
  indicator?: "chevron" | "plus"
}) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex flex-1 items-center justify-between py-4 font-medium transition-colors hover:text-accent-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm [&[data-panel-open]>.tg-acc-chevron]:rotate-180",
          className
        )}
        {...props}
      >
        {children}
        {indicator === "plus" ? (
          <span
            aria-hidden="true"
            className="inline-flex size-6 shrink-0 items-center justify-center text-accent-energy"
          >
            <PlusSignIcon className="size-4 group-data-[panel-open]:hidden" />
            <MinusSignIcon className="hidden size-4 group-data-[panel-open]:block" />
          </span>
        ) : (
          <ChevronDownIcon
            className="tg-acc-chevron h-4 w-4 shrink-0 transition-transform duration-base ease-out"
          />
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}
AccordionTrigger.displayName = "AccordionTrigger"

function AccordionContent({
  className,
  children,
  ...props
}: WithClassName<AccordionPrimitive.Panel.Props>) {
  return (
    <AccordionPrimitive.Panel
      keepMounted
      className="text-sm"
      {...props}
      render={({ hidden: _hidden, ...panelProps }, state) => (
        // hidden is stripped so the close spring can play, but the kept-mounted
        // closed panel must not stay reachable: inert removes it from tab order
        // and the accessibility tree.
        <div {...panelProps} inert={state.open ? undefined : true}>
          <motion.div
            animate={
              state.open
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={springStateChange}
            initial={false}
            className="overflow-hidden"
          >
            <div className={cn("pb-4 pt-0", className)}>{children}</div>
          </motion.div>
        </div>
      )}
    />
  )
}
AccordionContent.displayName = "AccordionContent"

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

// Ant Design Icons, the icon library this system pairs with, drawn inline
// so the installed component loads no icon at runtime:
// "ant-design:down-outlined"
// [BD-1029]
function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 1024 1024" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2L227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7"/>
    </svg>
  )
}

function PlusSignIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 1024 1024" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8"/><path fill="currentColor" d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8Z"/>
    </svg>
  )
}

function MinusSignIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 1024 1024" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M872 474H152c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h720c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8"/>
    </svg>
  )
}
