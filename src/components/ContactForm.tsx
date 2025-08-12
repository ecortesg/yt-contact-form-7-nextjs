"use client"

import { sendFormData } from "@/server/actions"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { useActionState } from "react"

export function ContactForm() {
  const [state, action, isPending] = useActionState(sendFormData, {})

  return (
    <form
      action={action}
      className="w-full max-w-3xl rounded-lg bg-white px-4 py-12"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="text-center text-4xl">Contact</h1>
        <div className="flex gap-4">
          <div className="flex-1 space-y-2">
            <Label htmlFor="first-name">First name</Label>
            <Input
              id="first-name"
              name="first-name"
              defaultValue={state.payload?.get("first-name") || ""}
            />
            {state.invalid_fields_obj?.["first-name"] && (
              <p className="text-destructive">
                {state.invalid_fields_obj["first-name"]}
              </p>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="last-name">Last name</Label>
            <Input
              id="last-name"
              name="last-name"
              defaultValue={state.payload?.get("last-name") || ""}
            />
            {state.invalid_fields_obj?.["last-name"] && (
              <p className="text-destructive">
                {state.invalid_fields_obj["last-name"]}
              </p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            defaultValue={state.payload?.get("email") || ""}
          />
          {state.invalid_fields_obj?.["email"] && (
            <p className="text-destructive">
              {state.invalid_fields_obj["email"]}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            defaultValue={state.payload?.get("message") || ""}
          />
          {state.invalid_fields_obj?.["message"] && (
            <p className="text-destructive">
              {state.invalid_fields_obj["message"]}
            </p>
          )}
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Sending..." : "Send"}
        </Button>
        <p className={state.status === "mail_sent" ? "" : "text-destructive"}>
          {state.message}
        </p>
      </div>
    </form>
  )
}
